const { ClientStatus, Connection } = require('./connection')

const JWT = require('jsonwebtoken')
const crypto = require('crypto')
const debug = require('debug')('bedrockx')

const curve = 'secp384r1'
const pem = { format: 'pem', type: 'sec1' }
const der = { format: 'der', type: 'spki' }

class Player extends Connection {
    constructor(server, connection) {
        super()
        this.server = server
        this.serializer = server.serializer
        this.deserializer = server.deserializer
        this.connection = connection
        this.options = server.options

        this.status = ClientStatus.Authenticating

        this.batchHeader = this.server.batchHeader
        this.disableEncryption = this.server.disableEncryption

        this.compressionAlgorithm = this.server.compressionAlgorithm
        this.compressionLevel = this.server.compressionLevel
        this.compressionThreshold = this.server.compressionThreshold
        this.compressionHeader = this.server.compressionHeader

        this._sentNetworkSettings = false

        this.ecdhKeyPair = crypto.generateKeyPairSync('ec', { namedCurve: curve })
        this.publicKeyDER = this.ecdhKeyPair.publicKey.export(der)
        this.privateKeyPEM = this.ecdhKeyPair.privateKey.export(pem)
        this.clientX509 = this.publicKeyDER.toString('base64')

        this.batch.updateCompressionSettings(this)
    }

    getUserData() {
        return this.userData
    }

    sendNetworkSettings() {
        this.batch.updateCompressionSettings(this)

        this.write("NetworkSettings", {
            CompressionThreshold: this.server.compressionThreshold,
            CompressionAlgorithm: this.server.compressionAlgorithm,
            ClientThrottleEnabled: false,
            ClientThrottleThreshold: 0,
            ClientThrottleScalar: 0,
            SCTPRecoveryProfile: 0
        })

        this._sentNetworkSettings = true
        this.compressionReady = true

        this.batch.updateCompressionSettings(this)
    }

    onLogin(packet) {
        const body = packet.data
        this.emit('loggingIn', body)

        const clientVer = body.params.ClientNetworkVersion
        const tokens = body.params.ConnectionRequest
        if (!tokens?.Client || !tokens?.Identity) throw new Error('Login packet is missing connection request data')

        const tokenParts = String(tokens.Client).split('.')
        if (tokenParts.length !== 3) throw new Error('Login token is malformed')

        const [headerPart, payloadPart, signaturePart] = tokenParts
        const skinHeader = JSON.parse(Buffer.from(headerPart, 'base64url').toString('utf8'))
        const skinData = JSON.parse(Buffer.from(payloadPart, 'base64url').toString('utf8'))

        if (!skinHeader?.x5u) throw new Error('Login token is missing x5u header, cannot derive shared secret')
        if (skinHeader.alg && skinHeader.alg !== 'ES384') throw new Error('Unsupported login token algorithm')

        const publicKey = crypto.createPublicKey({
            key: Buffer.from(skinHeader.x5u, 'base64'),
            format: 'der',
            type: 'spki'
        })

        const verified = crypto.verify('sha384', Buffer.from(`${headerPart}.${payloadPart}`), { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(signaturePart, 'base64url'))
        if (!verified) throw new Error('Login token signature is invalid')

        const identity = JSON.parse(String(tokens.Identity))
        let tokenData = {}
        if (identity.Token) {
            const identityParts = String(identity.Token).split('.')
            if (identityParts.length < 2) throw new Error('Identity token is malformed')
            tokenData = JSON.parse(Buffer.from(identityParts[1], 'base64url').toString('utf8'))
        }

        const salt = crypto.randomBytes(16)
        const sharedSecret = crypto.diffieHellman({ privateKey: this.ecdhKeyPair.privateKey, publicKey })
        this.secretKeyBytes = crypto.createHash('sha256').update(salt).update(sharedSecret).digest()

        const token = JWT.sign({ salt: salt.toString('base64') }, this.ecdhKeyPair.privateKey, { algorithm: 'ES384', header: { x5u: this.clientX509 } })

        const skipHandshake = this.disableEncryption;
        if (!skipHandshake) {
            this.write("ServerToClientHandshake", { HandshakeWebToken: token })
            this.startEncryption(this.secretKeyBytes.subarray(0, 16))
        }

        this.userData = tokenData
        this.skinData = skinData
        this.version = clientVer

        this.emit('login', { user: this.userData })

        if (skipHandshake) this.onHandshake()
    }

    sendDisconnectStatus(playStatus) {
        if (this.status === ClientStatus.Disconnected) return

        this.write("PlayStatus", { Status: { LoginSuccess: 0, PlayerSpawn: 3 }[playStatus] ?? playStatus })
        this.close('kick')
    }

    disconnect(Params) {
        if (this.status === ClientStatus.Disconnected || this._disconnecting) return

        this._disconnecting = true

        try {
            this.write("Disconnect", Params)
        } catch { }

        this.disconnectTimer = setTimeout(() => {
            this.disconnectTimer = null
            this.close('kick')
        }, 100)
    }

    close(reason) {
        if (this.disconnectTimer) {
            clearTimeout(this.disconnectTimer)
            this.disconnectTimer = null
        }

        if (this.status === ClientStatus.Disconnected) return

        this.status = ClientStatus.Disconnected
        const connection = this.connection
        this.connection = null

        try {
            connection?.close()
        } catch { }

        this.emit('close', reason)
        this.removeAllListeners()

        this.batch?.flush()
        this.batch = null
        this.cipher?.destroy?.()
        this.decipher?.destroy?.()
        this.cipher = null
        this.decipher = null
        this.secretKeyBytes = null
    }

    onHandshake() {
        if (this.status !== ClientStatus.Authenticating) return
        this.write("PlayStatus", { Status: 0 })
        this.status = ClientStatus.Initializing
        this.emit('join')
    }

    readPacket(packet) {
        if (this.options.disableTargetListeners && this.readVarInt(packet).value >= 1024) return

        let data, des
        try {
            data = this.parseBuffer(packet)
            des = this.deserializer.parsePacketBuffer(data.Buffer)
        } catch (e) {
            debug(e)

            this.disconnect({
                Reason: 41,
                Messages: "DisconnectPacketMessages",
                Message: 'Server error',
                FilteredMessage: ''
            })
            return
        }

        try {
            switch (des.data.name) {
                case "RequestNetworkSettings":
                    this.sendNetworkSettings()
                    this.compressionLevel = this.server.compressionLevel
                    return
                case "Login":
                    this.onLogin(des)
                    if (!this._sentNetworkSettings) this.sendNetworkSettings()
                    return
                case "ClientToServerHandshake":
                    this.onHandshake()
                    break
                case "SetLocalPlayerAsInitialized":
                    this.status = ClientStatus.Initialized
                    break
            }
        } catch (e) {
            this.disconnect({
                Reason: 41,
                Messages: "DisconnectPacketMessages",
                Message: 'Server error',
                FilteredMessage: ''
            })
            return
        }

        this.emit(des.data.name, { SenderId: data.SenderId, Params: des.data.params })
    }
}

module.exports = { Player }