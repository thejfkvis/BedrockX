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
            case 'client_cache_status':
                this.upstream.write('client_cache_status', { enabled: this.enableChunkCaching })
                return
            case 'set_local_player_as_initialized':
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
        const packetId = packet[0];

        let des
        try {
            des = this.deserializer.parsePacketBuffer(packet)
        } catch (e) {
            if (this.status !== 0) this.sendBuffer(packet)
            return
        }

        const { name, params } = des.data

        if (name === 'play_status' && params.status === 'login_success') return

        this.emit('clientbound', des.data, des)

        if (!des.canceled) {
            switch (name) {
                case 'start_game':
                    this.player_unique_id = params.entity_id;
                    this.sentStartGame = true
                    this.flushChunks();
                    break;
                case 'level_chunk':
                    if (!this.sentStartGame) {
                        this.chunkSendCache.push(packet);
                        return;
                    }
                    break;
                case 'item_registry':
                    const states = params.itemstates;
                    if (states) {
                        for (let i = 0; i < states.length; i++) {
                            if (states[i].name === 'minecraft:shield') {
                                const rid = states[i].runtime_id;
                                this.serializer.proto.setVariable('ShieldItemID', rid);
                                this.deserializer.proto.setVariable('ShieldItemID', rid);
                                break;
                            }
                        }
                    }
                    break;
                case 'update_player_game_type':
                    if (this.player_unique_id === params.player_unique_id) {
                        this.write("set_player_game_type", { gamemode: params.gamemode });
                    }
                    break
            }

            des.modified ? this.write(name, params) : this.sendBuffer(packet);
        }
    }

    readPacket(packet) {
        if (!this.startRelaying) {
            super.readPacket(packet);
            return;
        }

        let des
        try {
            des = this.deserializer.parsePacketBuffer(packet)
        } catch (e) {
            if (this.upstream) this.upstream.sendBuffer(packet)
            return;
        }

        this.emit('serverbound', des.data, des)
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

            client.once('resource_packs_info', (params) => {
                if (settled) return
                settled = true
                clearTimeout(timer)
                client.write('client_cache_status', { enabled: false })

                ds.upstream = client

                const data = { name: 'resource_packs_info', params }
                ds.emit('clientbound', data, { canceled: false })
                ds.write('resource_packs_info', params)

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