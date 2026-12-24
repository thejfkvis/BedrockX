const { Client } = require('./client')
const { Server } = require('./server')
const { Player } = require('./serverPlayer')

class RelayPlayer extends Player {
    constructor(server, conn) {
        super(server, conn)

        this.startRelaying = false
        this.once('join', () => {
            this.startRelaying = true
            this.flushChunks();
        })

        this.upInLog = this.upOutLog = this.downInLog = this.downOutLog = (...msg) => { }

        this.chunkSendCache = []
        this.sentStartGame = false
        this.pendingUpstreamPackets = []
        this.player_unique_id = -1;

        this.serializer = this.server.serializer;
        this.deserializer = this.server.deserializer;
    }

    forwardToUpstream(data, packet, modified) {
        switch (data.name) {
            case 'ClientCacheStatus':
                this.upstream.write('ClientCacheStatus', { IsCacheSupported: this.enableChunkCaching })
                return
            case 'SetLocalPlayerAsInitialized':
                this.status = 3
                break;
        }

        !modified && packet ? this.upstream.sendBuffer(packet) : this.upstream.write(data.name, data.params)
    }

    flushChunks() {
        if (this.chunkSendCache.length === 0) return;
        while (this.chunkSendCache.length > 0) {
            this.sendBuffer(this.chunkSendCache.shift());
        }
    }

    readUpstream(packet) {
        if (this.status === 0) return
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return;

        let des, data
        try {
            data = this.parseBuffer(packet)
            des = this.deserializer.parsePacketBuffer(data.Buffer)
        } catch (e) {
            if (this.status !== 0) this.sendBuffer(packet)
            return
        }

        const { name, params } = des.data

        if (name === "PlayStatus" && params.Status === 0) return;
        this.emit('clientbound', { TargetId: data.TargetId, Name: name, Params: params }, des)

        if (!des.canceled) {
            switch (name) {
                case "StartGame":
                    this.player_unique_id = params.EntityID;
                    this.sentStartGame = true
                    this.flushChunks();
                    break;
                case "LevelChunk":
                    if (!this.sentStartGame) {
                        this.chunkSendCache.push(packet);
                        return;
                    }
                    break;
                case "ItemRegistry":
                    break;
                case "UpdatePlayerGameType":
                    if (this.player_unique_id === params.TargetPlayer) {
                        this.write("SetPlayerGameType", { PlayerGameType: params.PlayerGameType });
                    }
                    break
            }

            des.modified ? this.write(name, params) : this.sendBuffer(packet);
        }
    }

    readPacket(packet) {
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return;

        if (!this.startRelaying) {
            super.readPacket(packet);
            return;
        }

        let des, data
        try {
            data = this.parseBuffer(packet);
            des = this.deserializer.parsePacketBuffer(data.Buffer)
        } catch (e) {
            if (this.upstream) this.upstream.sendBuffer(packet)
            return;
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
        if (this.status !== 0) {
            this.upstream?.close(reason)
            this.upstream = null
        }
        super.close(reason)
        this.chunkSendCache = []
    }
}

class Relay extends Server {
    /**
     * Creates a new non-transparent proxy connection to a destination server
     * @param {Options} options
     */
    constructor(options) {
        super(options)
        this.RelayPlayer = options.relayPlayer || RelayPlayer
        this.forceSingle = options.forceSingle
        this.upstreams = new Map()
        this.enableChunkCaching = options.enableChunkCaching
    }

    async openUpstreamConnection(ds, clientAddr) {
        const destination = this.options.destination
        const extra = (await destination.prepare?.(ds)) ?? {}
        const transports = destination.transports?.length ? destination.transports : [destination.transport]
        let failure
        for (const transport of transports) {
            if (ds.status === 0 /* Disconnected */) return
            try {
                await this.attemptUpstream(ds, clientAddr, transport, extra, transports.length > 1)
                return
            } catch (err) {
                failure = err
            }
        }
        throw failure
    }
    attemptUpstream(ds, clientAddr, transport, extra, hasFallback) {
        const destination = this.options.destination
        const options = {
            authTitle: this.options.authTitle,
            flow: this.options.flow,
            deviceType: this.options.deviceType,
            username: ds.profile?.name || undefined,
            version: extra.version ?? this.options.version,
            host: destination.host,
            port: destination.port,
            transport,
            scheme: destination.scheme,
            verifyServerIdentity: this.options.verifyServerIdentity,
            networkId: destination.networkId,
            remoteIds: destination.remoteIds,
            nonce: extra.nonce,
            authflow: this.options.authflow,
            protocolVersion: extra.protocolVersion ?? this.options.protocolVersion,
            onMsaCode: (code) => {
                if (this.options.onMsaCode) {
                    this.options.onMsaCode(code, ds)
                } else {
                    ds.disconnect("It's your first time joining. Please sign in and reconnect to join this server:\n\n" + code.message)
                }
            },
            profilesFolder: this.options.profilesFolder,
            autoInitPlayer: false,
            delayedInit: true,
            skinData: {
                ...ds.skinData,
                ...this.options.skinData
            }
        }
        return new Promise(async (resolve, reject) => {

            const client = new Client(options)
            let settled = false
            const fail = (err) => {
                if (settled) return false
                settled = true
                clearTimeout(timer)
                try { client.close() } catch { }
                reject(err instanceof Error ? err : new Error(String(err)))
                return true
            }
            const timer = hasFallback ? setTimeout(() => fail(new Error('timed out waiting for the host')), 20000) : null
            try {

                await client.init()
                client.connect()
            } catch (err) {
                fail(err)
                return
            }

            client.once("ResourcePacksInfo", (params) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer)
                client.write("ClientCacheStatus", { IsCacheSupported: false })

                ds.upstream = client

                const data = { Name: "ResourcePacksInfo", TargetId: 0, Params: params }
                ds.emit("clientbound", data, { canceled: false })
                ds.write("ResourcePacksInfo", params.Params, 0, 0)

                const len = ds.pendingUpstreamPackets.length
                if (len > 0) {
                    for (let i = 0; i < len; i++) {
                        const pending = ds.pendingUpstreamPackets[i]
                        ds.forwardToUpstream(pending.data, pending.packet, pending.modified)
                    }

                    ds.pendingUpstreamPackets = [];
                }

                client.readPacket = (packet) => ds.readUpstream(packet)

                this.emit('join', ds, client)
                resolve()
            })

            client.on('error', (err) => {
                if (fail(err)) return

                ds.disconnect('Server error: ' + (err?.message ?? err))

                this.upstreams.delete(clientAddr)
            })

            client.on('close', (reason) => {
                if (fail(new Error(reason ? String(reason) : 'closed before the login finished'))) return

                ds.disconnect(reason ? `Backend server closed connection (${reason})` : 'Backend server closed connection')

                this.upstreams.delete(clientAddr)
            })

            this.upstreams.set(clientAddr, client)
        })
    }

    closeUpstreamConnection(clientAddr) {
        const up = this.upstreams.get(clientAddr)
        if (!up) throw Error(`unable to close non open connection ${clientAddr}`)
        up.close()

        this.upstreams.delete(clientAddr)
    }

    onOpenConnection = (conn) => {
        this.clientCount++

        const player = new this.RelayPlayer(this, conn)
        this.clients[conn.address] = player

        this.emit('connect', player)

        player.on('login', () => {
            this.openUpstreamConnection(player, conn.address).catch((e) => {
                player.disconnect('Could not connect to the destination: ' + (e?.message ?? e))
            })
        })

        player.on('close', (reason) => {
            this.clientCount--
            delete this.clients[conn.address]
        })
    }

    close(...a) {
        for (const [, v] of this.upstreams) {
            v.close(...a)
        }
        Promise.resolve(this.options.destination?.release?.()).catch(() => { })

        super.close(...a)
    }
}

module.exports = { Relay }