const { ClientStatus, Connection } = require('./connection')
const { createDeserializer, createSerializer } = require('./transforms/serializer')
const { NethernetClient } = require('./nethernet')
const { authenticate } = require('./client/auth')
const { NethernetSignal } = require('./websocket/signal')
const { NethernetJSONRPC } = require('./websocket/signal-jsonrpc')
const { BDSSignaling } = require('./bds/signaling')

const JWT = require('jsonwebtoken')
const crypto = require('crypto')

const steve = require("./skins/steve.json");

const { v4 } = require('uuid')

const pem = { format: 'pem', type: 'sec1' }
const der = { format: 'der', type: 'spki' }

class Client extends Connection {
    connection

    constructor(options) {
        super()
        this.options = { ...options }
        this.compressionAlgorithm = 'none'
        this.compressionThreshold = 512
        this.compressionLevel = options.compressionLevel

        this.options.transport ??= 'NETHERNET'
        if (!this.options.transport.includes('NETHERNET')) throw new Error(`Unsupported transport "${this.options.transport}", only NETHERNET transports are supported`)
        this.nethernet = {}

        if (!options.delayedInit) this.init()
    }

    async init() {
        this.serializer = createSerializer()
        this.deserializer = createDeserializer()
        this.features = { compressorInHeader: true }

        this.ecdhKeyPair = crypto.generateKeyPairSync('ec', { namedCurve: "secp384r1" })
        this.clientX509 = this.ecdhKeyPair.publicKey.export(der).toString('base64')
        this.privateKeyPEM = this.ecdhKeyPair.privateKey.export(pem)
        this.bdsSignaling = null

        await authenticate(this, this.options)

        switch (this.options.transport) {
            case "NETHERNET":
            case "NETHERNET_JSONRPC":
                try {
                    this.connection = new NethernetClient({ networkId: this.options.networkId, token: this.token, ecdhKeyPair: this.ecdhKeyPair })

                    this.batchHeader = null

                    this.nethernet.signalling = this.options.transport === "NETHERNET_JSONRPC" ? new NethernetJSONRPC(this.connection.nethernet.networkId, this.options.authflow, this.options.version, this.options.networkId, this.options.remoteIds) : new NethernetSignal(this.connection.nethernet.networkId, this.options.authflow, this.options.version, this.options.networkId)

                    await this.nethernet.signalling.connect()

                    this.connection.nethernet.credentials = this.nethernet.signalling.credentials
                    this.connection.nethernet.signalHandler = this.nethernet.signalling.write.bind(this.nethernet.signalling)

                    this.nethernet.signalling.on('signal', signal => this.connection.nethernet.handleSignal(signal))
                } catch (e) {
                    console.error("Failed to initialize Nethernet connection:", e)
                    throw e
                }
                break;
            case "NETHERNET_BDS":
                this.bdsSignaling = new BDSSignaling({
                    baseUrl: `${this.options.scheme ?? 'http'}://${this.options.host}:${this.options.port}`,
                    verifyServerIdentity: this.options.verifyServerIdentity !== false
                })

                this.serverInfo = await this.bdsSignaling.connect()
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

                this.bdsSignaling.on('signal', (signal) => this.connection.handleSignal(signal))
                break;
            case "NETHERNET_LAN":
                this.connection = new NethernetClient({ direct: true, address: this.options.host, port: this.options.port, token: this.token, ecdhKeyPair: this.ecdhKeyPair })

                try {
                    this.legacyChain = await this.options.authflow.getMinecraftBedrockToken(this.clientX509)
                } catch (e) {}

                this.batchHeader = null
                break;
        }

        this.batch.updateCompressionSettings(this)

        this.emit('connect_allowed')
    }

    connect() {
        if (!this.connection) throw new Error('Connect not currently allowed')
        this._connect()
    }

    onEncapsulated = (encapsulated) => {
        this.handle(Buffer.from(encapsulated.buffer))
    }

    _connect = async () => {
        this.connection.onConnected = () => {
            this.status = ClientStatus.Connecting
            this.write('request_network_settings', { client_protocol: this.options.protocolVersion })
        }

        this.connection.onCloseConnection = (reason) => {
            this.close(reason)
        }

        this.connection.onEncapsulated = this.onEncapsulated
        Promise.resolve(this.connection.connect()).catch((err) => this.emit('error', err))
    }

    sendLogin() {
        this.status = ClientStatus.Authenticating
  
        let payload = {
            ClientRandomId: Date.now(),
            GameVersion: this.options.version,
            CurrentInputMode: 2,
            DefaultInputMode: 2,
            SelfSignedId: String(this.tokenData?.selfSignedId || ''),
            GUIScale: -1,
            LanguageCode: 'en_US',
            DeviceId: v4().replace(/-/g, ''),
            DeviceOS: 1,
            DeviceModel: String(this.tokenData?.deviceModel || 'Windows'),
            UIProfile: 1,
            MaxViewDistance: 2,
            MemoryTier: 3,
            PlatformType: 1,
            GraphicsMode: 1,
            TrustedSkin: steve.PersonaSkin,
            OverrideSkin: false,
            FilterProfanity: false,
            ThirdPartyName: this.tokenData?.xname || 'Player',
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

        const PlayFabId = this.tokenData.mid.toLowerCase() || "";

        const updPFID = (data) => btoa(atob(data).replaceAll(`aed7e8a4d485a49a-5`, `${PlayFabId}-5`));
        payload.SkinId = `persona-${PlayFabId || ""}-5`;
        payload.SkinGeometryData = updPFID(payload.SkinGeometryData);
        payload.SkinResourcePatch = updPFID(payload.SkinResourcePatch);

        this.write('login', {
            protocol_version: this.options.protocolVersion,
            tokens: {
                identity: JSON.stringify({ AuthenticationType: 0, Token: this.token }),
                client: JWT.sign(payload, this.ecdhKeyPair.privateKey, { algorithm: 'ES384', header: { x5u: this.clientX509 } })
            }
        })
    }

    disconnect(reason = 'Client leaving') {
        if (this.status === ClientStatus.Disconnected) return

        this.close(reason)
    }

    close(reason) {
        if (this.status !== ClientStatus.Disconnected) this.emit('close', reason) // Emit close once
        this.batch = null;
        this.connection?.close()
        this.removeAllListeners()
        this.status = ClientStatus.Disconnected
        this.nethernet?.signalling?.destroy()
        this.nethernet = null
    }

    readPacket(packet) {
        try {
            var des = this.deserializer.parsePacketBuffer(packet) // eslint-disable-line
        } catch (e) {
            this.emit('error', e)
            return
        }

        // Abstract some boilerplate before sending to listeners
        switch (des.data.name) {
            case 'network_settings':
                const algorithm = des.data.params.compression_algorithm
                this.compressionAlgorithm = algorithm === 'snappy' || algorithm === 1 ? 'snappy' : (algorithm === 'none' || algorithm === 65535 ? 'none' : 'deflate')
                this.compressionHeader = this.compressionAlgorithm === 'snappy' ? 1 : (this.compressionAlgorithm === 'none' ? 255 : 0)
                this.compressionThreshold = des.data.params.compression_threshold
                this.compressionReady = true
                this.batch.updateCompressionSettings(this)

                this.sendLogin()
                break
            case 'server_to_client_handshake':
                this.write('client_to_server_handshake', {})
                this.status = ClientStatus.Initializing
                break
            case 'disconnect': // Client kicked
                this.emit('kick', des.data.params)
                this.close()
                break
            case 'item_registry':
                des.data.params.itemstates?.forEach(state => {
                    if (state.name === 'minecraft:shield') {
                        this.serializer.proto.setVariable('ShieldItemID', state.runtime_id)
                        this.deserializer.proto.setVariable('ShieldItemID', state.runtime_id)
                    }
                })
                break
            case 'play_status':
                if (this.status === ClientStatus.Authenticating) this.status = ClientStatus.Initializing
                break
            default:
                break
        }

        this.emit(des.data.name, des.data.params)
    }
}

module.exports = { Client }