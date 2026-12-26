const { ClientStatus, Connection } = require('./connection')
const { createDeserializer, createSerializer } = require('./transforms/serializer')
const { NethernetClient } = require('./nethernet')
const { authenticate } = require('./client/auth')
const { NethernetSignal } = require('./websocket/signal')
const { NethernetJSONRPC } = require('./websocket/signal-jsonrpc')
const { BDSSignaling } = require('./bds/signaling')
const { v4 } = require('uuid')

const JWT = require('jsonwebtoken')
const crypto = require('crypto')
const debug = require('debug')('bedrockx')

const steve = require("./skins/steve.json");

const pem = { format: 'pem', type: 'sec1' }
const der = { format: 'der', type: 'spki' }

class Client extends Connection {
    connection

    constructor(options) {
        super()
        this._closed = false
        this.options = { ...options }
        this.compressionAlgorithm = 'none'
        this.compressionThreshold = 512
        this.compressionLevel = options.compressionLevel

        this.options.transport ??= 'NETHERNET'
        if (!this.options.transport.includes('NETHERNET')) throw new Error(`Unsupported transport "${this.options.transport}", only NETHERNET transports are supported`)
        this.nethernet = {}

        if (!options.delayedInit) {
            this.init().catch((err) => {
                if (this._closed) return
                this.listenerCount('error') ? this.emit('error', err) : console.error(err)
            })
        }
    }

    onSignallingError = (err) => {
        if (this._closed) return
        this.listenerCount('error') ? this.emit('error', err) : debug(err)
    }

    async init() {
        if (this._closed) return

        this.serializer = createSerializer()
        this.deserializer = createDeserializer()

        this.ecdhKeyPair = crypto.generateKeyPairSync('ec', { namedCurve: "secp384r1" })
        this.clientX509 = this.ecdhKeyPair.publicKey.export(der).toString('base64')
        this.privateKeyPEM = this.ecdhKeyPair.privateKey.export(pem)
        this.bdsSignaling = null

        await authenticate(this, this.options)
        if (this._closed) return

        this.nethernet = {}

        switch (this.options.transport) {
            case "NETHERNET":
            case "NETHERNET_JSONRPC":
                try {
                    this.connection = new NethernetClient({ networkId: this.options.networkId, token: this.token, ecdhKeyPair: this.ecdhKeyPair })

                    this.batchHeader = null

                    const signalling = this.options.transport === "NETHERNET_JSONRPC"
                        ? new NethernetJSONRPC(this.connection.nethernet.networkId, this.options.authflow, this.options.version, this.options.networkId, this.options.remoteIds)
                        : new NethernetSignal(this.connection.nethernet.networkId, this.options.authflow, this.options.version, this.options.networkId)
                    this.nethernet.signalling = signalling

                    signalling.on('signal', signal => this.connection?.nethernet.handleSignal(signal))

                    await signalling.connect()
                    if (this._closed) return

                    signalling.on('error', (error) => this.onSignallingError(error))
                    this.connection.nethernet.credentials = signalling.credentials
                    this.connection.nethernet.signalHandler = signalling.write.bind(signalling)
                } catch (e) {
                    if (this._closed) return
                    throw e
                }
                break;
            case "NETHERNET_BDS":
                this.bdsSignaling = new BDSSignaling({
                    baseUrl: `${this.options.scheme ?? 'http'}://${this.options.host}:${this.options.port}`,
                    verifyServerIdentity: this.options.verifyServerIdentity !== false
                })

                this.serverInfo = await this.bdsSignaling.connect()

                if (this._closed) {
                    this.bdsSignaling?.destroy()
                    return
                }

                if (this.serverInfo?.version) this.options.version = this.serverInfo.version
                if (Number.isInteger(this.serverInfo?.protocol)) this.options.protocolVersion = this.serverInfo.protocol

                this.connection = new NethernetClient({ networkId: 'bds', token: this.token, ecdhKeyPair: this.ecdhKeyPair, gatherAll: true })

                this.batchHeader = null
                this.nethernet.signalling = this.bdsSignaling

                this.connection.signalHandler = (signal) => {
                    this.bdsSignaling.write(signal).catch((error) => {
                        if (this.listenerCount('error')) this.emit('error', error)
                        this.close(error.message)
                    })
                }

                this.bdsSignaling.on('signal', (signal) => this.connection?.handleSignal(signal))
                break;
            case "NETHERNET_LAN":
                this.connection = new NethernetClient({ direct: true, address: this.options.host, port: this.options.port, token: this.token, ecdhKeyPair: this.ecdhKeyPair })

                if (this._closed) return

                this.batchHeader = null
                break;
        }

        if (this._closed) return

        this.batch?.updateCompressionSettings(this)

        this.emit('ConnectAllowed')
    }

    connect() {
        if (this._closed) throw new Error('Client is closed')
        if (!this.connection) throw new Error('Connect not currently allowed')
        this._connect()
    }

    onEncapsulated = (encapsulated) => {
        const buffer = encapsulated?.buffer
        this.handle(Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer))
    }

    _connect = async () => {
        if (this._closed || !this.connection) return

        this.connection.onConnected = () => {
            if (this._closed) return

            this.status = ClientStatus.Connecting

            this.write("RequestNetworkSettings", { ClientNetworkVersion: this.options.protocolVersion })
        }

        this.connection.onCloseConnection = (reason) => {
            this.close(reason)
        }

        this.connection.onEncapsulated = this.onEncapsulated
        Promise.resolve(this.connection.connect()).catch((err) => {
            if (this._closed) return
            this.listenerCount('error') ? this.emit('error', err) : debug(err)
        })
    }

    sendLogin() {
        this.status = ClientStatus.Authenticating

        let payload = {
            ClientRandomId: Date.now(),
            GameVersion: this.options.version,
            CurrentInputMode: 2,
            DefaultInputMode: 2,
            SelfSignedId: "",
            GUIScale: -1,
            LanguageCode: 'en_US',
            DeviceId: v4().replace(/-/g, '').toUpperCase(),
            DeviceOS: 2,
            DeviceModel: "iPhone14,3",
            UIProfile: 1,
            MaxViewDistance: 2,
            MemoryTier: 3,
            PlatformType: 1,
            GraphicsMode: 1,
            TrustedSkin: steve.PersonaSkin,
            OverrideSkin: false,
            FilterProfanity: false,
            ThirdPartyName: this.tokenData?.xname || "",
            ProfileHash: '',
            PlatformOnlineId: '',
            PlatformOfflineId: '',
            IsEduMode: false,
            TenantId: null,
            ADRole: null,
            IsEditorMode: false,
            ClientIsEditorCapable: true,
            ClientEditorConnectionIntent: 2,
            CompatibleWithClientSideChunkGen: true,
            ...steve,
            ...this.options.skinData
        }

        if (this.options.nonce) payload.Nonce = this.options.nonce

        this.PlayFabId = this.tokenData.mid || "";

        if (!this.options?.disablePFIDSkinUpdate) {
            const updPFID = (data) => btoa(atob(data).replaceAll(`aed7e8a4d485a49a-5`, `${this.PlayFabId.toLowerCase()}-1`));
            payload.SkinId = `persona-${this.PlayFabId.toLowerCase() || ""}-1`;
            payload.SkinGeometryData = updPFID(payload.SkinGeometryData);
            payload.SkinResourcePatch = updPFID(payload.SkinResourcePatch);
        }

        payload.PrimaryPlayFabId = this.PlayFabId;

        this.ClientJWT = JWT.sign(payload, this.ecdhKeyPair.privateKey, { algorithm: 'ES384', header: { x5u: this.clientX509 } })

        this.write("Login", {
            ClientNetworkVersion: this.options.protocolVersion,
            ConnectionRequest: {
                Identity: JSON.stringify({ AuthenticationType: 0, Token: this.token }),
                Client: this.ClientJWT
            }
        })
    }

    disconnect(reason = 'Client leaving') {
        if (this.status === ClientStatus.Disconnected) return

        this.close(reason)
    }

    close(reason) {
        if (this._closed) return
        this._closed = true

        if (this.status !== ClientStatus.Disconnected) this.emit('close', reason) // Emit close once

        const connection = this.connection
        const nethernet = this.nethernet
        this.connection = null
        this.nethernet = null

        this.batch?.flush()
        this.batch = null

        this.cipher?.destroy?.()
        this.decipher?.destroy?.()
        this.cipher = null
        this.decipher = null

        try {
            connection?.close()
        } catch { }

        try {
            Promise.resolve(nethernet?.signalling?.destroy?.()).catch(() => { })
        } catch { }

        this.removeAllListeners()
        this.status = ClientStatus.Disconnected
    }

    readPacket(packet) {
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return;

        try {
            var data = this.parseBuffer(packet);
            var des = this.deserializer.parsePacketBuffer(data.Buffer) // eslint-disable-line
        } catch (e) {
            debug(e)
            this.emit('error', e)
            return
        }

        this.emit(des.data.name, { TargetId: data.TargetId, Params: des.data.params })

        if (data.TargetId !== 0) return;

        switch (des.data.name) {
            case "NetworkSettings":
                const algorithm = des.data.params.CompressionAlgorithm;
                this.compressionAlgorithm = algorithm === 'snappy' || algorithm === 1 ? 'snappy' : (algorithm === 'none' || algorithm === 65535 ? 'none' : 'deflate')
                this.compressionHeader = this.compressionAlgorithm === 'snappy' ? 1 : (this.compressionAlgorithm === 'none' ? 255 : 0)
                this.compressionThreshold = des.data.params.CompressionThreshold
                this.compressionReady = true
                this.batch.updateCompressionSettings(this)

                this.sendLogin()
                break
            case "ServerToClientHandshake":
                this.write("ClientToServerHandshake", {})
                this.status = ClientStatus.Initializing
                break
            case "Disconnect": // Client kicked
                this.close()
                break
            case "PlayStatus":
                if (this.status === ClientStatus.Authenticating) this.status = ClientStatus.Initializing
                break
            default:
                break
        }
    }
}

module.exports = { Client }