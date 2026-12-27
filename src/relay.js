const { Client } = require('./client')
const { Server } = require('./server')
const { Player } = require('./serverPlayer')
const { BDSSignaling } = require('./bds/signaling')

const os = require('os')
const debug = require('debug')('bedrockx')

function lanAddress() {
    const lan = Object.values(os.networkInterfaces()).flat()
        .filter(i => i && i.family === 'IPv4' && !i.internal)
        .map(i => i.address)

    return lan.find(a => a.startsWith('192.168.')) || lan[0]
}

async function resolveServer(host, port) {
    for (const scheme of ['http', 'https']) {
        try {
            await new BDSSignaling({ baseUrl: `${scheme}://${host}:${port}`, timeout: 8000 }).connect()
            return { transport: 'NETHERNET_BDS', host, port, scheme }
        } catch (e) { }
    }
    return { transport: 'NETHERNET_BDS', host, port, scheme: 'http' }
}

class RelayPlayer extends Player {
    constructor(server, conn) {
        super(server, conn)

        this.startRelaying = false
        this.once('join', () => {
            this.startRelaying = true
            this.flushChunks()
        })

        this.upInLog = this.upOutLog = this.downInLog = this.downOutLog = () => { }

        this.chunkSendCache = []
        this.sentStartGame = false
        this.pendingUpstreamPackets = []
        this.PlayerUniqueId = -1
        this.enableChunkCaching = server.enableChunkCaching ?? false

        this.serializer = this.server.serializer
        this.deserializer = this.server.deserializer
    }

    forwardToUpstream(data, packet, modified) {
        switch (data.name) {
            case 'ClientCacheStatus':
                this.upstream.write('ClientCacheStatus', { IsCacheSupported: Boolean(this.enableChunkCaching) })
                return
            case 'SetLocalPlayerAsInitialized':
                this.status = 3
                break
        }

        !modified && packet ? this.upstream.sendBuffer(packet) : this.upstream.write(data.name, data.params)
    }

    flushChunks() {
        const chunks = this.chunkSendCache
        if (chunks.length === 0) return

        this.chunkSendCache = []
        for (let i = 0; i < chunks.length; i++) this.sendBuffer(chunks[i])
    }

    readUpstream(packet) {
        if (this.status === 0) return
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return

        let data, des
        try {
            data = this.parseBuffer(packet)
            des = this.deserializer.parsePacketBuffer(data.Buffer)
        } catch (e) {
            debug(e)
            if (this.status !== 0) this.sendBuffer(packet)
            return
        }

        const { name, params } = des.data

        if (name === "PlayStatus" && params.Status === 0) return

        this.emit('clientbound', { TargetId: data.TargetId, Name: name, Params: params }, des)

        if (des.canceled) return

        des.modified ? this.write(name, params) : this.sendBuffer(packet)

        if (data.TargetId > 0) return;

        switch (name) {
            case "StartGame":
                this.PlayerUniqueId = params.EntityID
                this.sentStartGame = true
                this.flushChunks()
                break
            case "LevelChunk":
                if (!this.sentStartGame) this.chunkSendCache.push(packet)
                break
            case "ItemRegistry":
                break
            case "UpdatePlayerGameType":
                if (this.PlayerUniqueId === params.TargetPlayer) {
                    this.write("SetPlayerGameType", { PlayerGameType: params.PlayerGameType })
                }
                break
            case "Transfer":
                if (this.server.followTransfer(this, params)) des.modified = true
                break;
            case "Disconnect":
                this.emit('Disconnect', params ?? { Reason: 41, Messages: "None" })
                break;
        }
    }

    readPacket(packet) {
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return;

        if (!this.startRelaying) {
            super.readPacket(packet)
            return
        }

        let data, des
        try {
            data = this.parseBuffer(packet)
            des = this.deserializer.parsePacketBuffer(data.Buffer)
        } catch (error) {
            debug(error)
            if (this.upstream) this.upstream.sendBuffer(packet)
            return
        }

        this.emit('serverbound', { SenderId: data.SenderId, Name: des.data.name, Params: des.data.params }, des)
        if (des.canceled) return

        if (!this.upstream) {
            this.pendingUpstreamPackets.push({ data: des.data, packet, modified: des.modified })
            return
        }

        this.forwardToUpstream(des.data, packet, des.modified)
    }

    close(reason) {
        const upstream = this.upstream
        this.upstream = null
        if (upstream) {
            try { upstream.close(reason) } catch { }
        }

        super.close(reason)
        this.chunkSendCache = []
        this.pendingUpstreamPackets = []
    }
}

class Relay extends Server {
    /**
     * Creates a new non-transparent proxy connection to a destination server
     * @param {Options} options
     */
    constructor(options = {}) {
        super(options)
        this.RelayPlayer = options.relayPlayer || RelayPlayer
        this.forceSingle = options.forceSingle
        this.upstreams = new Map()
        this.transfers = new Map()
        this.enableChunkCaching = options.enableChunkCaching ?? false
    }

    ownAddress(player) {
        const used = /^([^:]*\.[^:]*):(\d+)$/.exec(String(player.skinData?.ServerAddress ?? ''))
        if (used && Number(used[2]) > 0) return { host: used[1], port: Number(used[2]) }

        const ports = this.transport?.nethernet?.httpPorts ?? []
        const host = lanAddress()
        const port = ports.includes(19132) ? 19132 : ports[0]

        return host && port ? { host, port } : null
    }

    followTransfer(player, params) {
        if (this.options.followTransfers === false || !params.server_address) return false

        const id = player.userData?.xid
        const own = this.ownAddress(player)
        if (!id || !own) return false

        const host = String(params.server_address)
        const port = params.port
        if (!(host === own.host && port === own.port)) {
            const now = Date.now()

            for (const [key, value] of this.transfers) {
                if (value.expires <= now) this.transfers.delete(key)
            }

            this.transfers.set(id, { host, port, expires: now + 60000 })
        }

        player.transferring = true
        params.server_address = own.host
        params.port = own.port
        return true
    }

    async openUpstreamConnection(ds, clientAddr) {
        let destination = this.options.destination

        const id = ds.userData?.xid
        const transfer = this.transfers.get(id)
        this.transfers.delete(id)
        if (transfer && transfer.expires > Date.now()) destination = await resolveServer(transfer.host, transfer.port)

        const extra = (await destination.prepare?.(ds)) ?? {}

        const transports = (destination.transports?.length ? destination.transports : [destination.transport]).filter(Boolean)
        if (transports.length === 0) throw new Error('Relay destination has no transport configured')

        let failure
        for (const transport of transports) {
            if (ds.status === 0) return

            try {
                await this.attemptUpstream(ds, clientAddr, transport, extra, destination)
                return
            } catch (err) {
                failure = err
            }
        }

        throw failure
    }

    attemptUpstream(ds, clientAddr, transport, extra, destination = this.options.destination) {
        const target = destination ?? this.options.destination
        const options = {
            authTitle: this.options.authTitle,
            flow: this.options.flow,
            deviceType: this.options.deviceType,
            username: ds.profile?.name || undefined,
            version: extra.version ?? this.options.version,
            host: target.host,
            port: target.port,
            transport,
            scheme: target.scheme,
            verifyServerIdentity: this.options.verifyServerIdentity,
            networkId: target.networkId,
            remoteIds: target.remoteIds,
            nonce: extra.nonce,
            authflow: this.options.authflow,
            protocolVersion: extra.protocolVersion ?? this.options.protocolVersion,
            onMsaCode: (code) => {
                this.options.onMsaCode ?
                    this.options.onMsaCode(code, ds) : ds.disconnect({
                        Reason: 41,
                        Messages: "DisconnectPacketMessages",
                        Message: "It's your first time joining. Please sign in and reconnect to join this server:\n\n" + code.message,
                        FilteredMessage: ''
                    })
            },
            profilesFolder: this.options.profilesFolder,
            autoInitPlayer: false,
            delayedInit: true,
            disablePFIDSkinUpdate: true,
            skinData: {
                ...ds.skinData,
                ...this.options.skinData
            }
        }

        const client = new Client(options)
        this.upstreams.set(clientAddr, client)

        const release = () => {
            if (this.upstreams.get(clientAddr) === client) this.upstreams.delete(clientAddr)
        }

        return new Promise((resolve, reject) => {
            let settled = false
            let timer = setTimeout(() => fail(new Error('timed out waiting for the host')), 25000)

            const fail = (err) => {
                if (settled) return false
                settled = true
                if (timer) clearTimeout(timer)
                release()
                try { client.close() } catch { }
                reject(err instanceof Error ? err : new Error(String(err)))
                return true
            }

            client.once("ResourcePacksInfo", (params) => {
                if (settled) return
                if (ds.status === 0) {
                    fail(new Error('client disconnected before the upstream was ready'))
                    return
                }

                settled = true
                if (timer) {
                    clearTimeout(timer)
                    timer = null
                }

                client.write("ClientCacheStatus", { IsCacheSupported: Boolean(ds.enableChunkCaching) })

                ds.upstream = client

                ds.emit("clientbound", { Name: "ResourcePacksInfo", TargetId: params.TargetId ?? 0, Params: params.Params }, { canceled: false })
                ds.write("ResourcePacksInfo", params.Params, 0, 0)

                const pending = ds.pendingUpstreamPackets
                ds.pendingUpstreamPackets = []
                for (const item of pending) ds.forwardToUpstream(item.data, item.packet, item.modified)

                client.readPacket = (packet) => ds.readUpstream(packet)

                this.emit('join', ds, client)
                resolve()
            })

            client.on('error', (err) => {
                if (fail(err)) return
                try { client.close() } catch { }

                if (!ds.transferring) {
                    ds.disconnect({
                        Reason: 41,
                        Messages: "DisconnectPacketMessages",
                        Message: 'Server error: ' + (err?.message ?? err),
                        FilteredMessage: ''
                    })
                }

                release()
            })

            client.on('Disconnect', (p) => {
                ds.disconnect(p.Params);
            })

            client.on('close', (reason) => {
                if (fail(new Error(reason ? String(reason) : 'closed before the login finished'))) return

                if (!ds.transferring) {
                    ds.disconnect({
                        Reason: 41,
                        Messages: "DisconnectPacketMessages",
                        Message: reason ? `Backend server closed connection (${reason})` : 'Backend server closed connection',
                        FilteredMessage: ''
                    })
                }

                release()
            })

            client.init().then(() => {
                if (settled) return
                client.connect()
            }).catch((err) => fail(err))
        })
    }

    closeUpstreamConnection(clientAddr) {
        const up = this.upstreams.get(clientAddr)
        if (!up) return false

        up.close()
        this.upstreams.delete(clientAddr)

        return true
    }

    onOpenConnection = (conn) => {
        this.clientCount++

        const player = new this.RelayPlayer(this, conn)
        this.clients[conn.address] = player

        this.emit('connect', player)

        player.on('login', () => {
            this.openUpstreamConnection(player, conn.address).catch((error) => {
                player.disconnect({
                    Reason: 41,
                    Messages: "DisconnectPacketMessages",
                    Message: 'Could not connect to the destination: ' + (error?.message ?? error),
                    FilteredMessage: ''
                })
            })
        })

        player.on('close', () => {
            this.clientCount = Math.max(0, this.clientCount - 1)
            delete this.clients[conn.address]
            const upstream = this.upstreams.get(conn.address)
            if (upstream) {
                this.upstreams.delete(conn.address)
                try { upstream.close() } catch { }
            }
        })
    }

    close(...a) {
        for (const [, v] of this.upstreams) v.close(...a)
        this.upstreams.clear()
        this.transfers.clear()
        Promise.resolve(this.options.destination?.release?.()).catch(() => { })

        super.close(...a)
    }
}

module.exports = { Relay }