const { EventEmitter } = require('events')
const { createDeserializer, createSerializer } = require('./transforms/serializer')
const { Player } = require('./serverPlayer')
const { NethernetServerAdvertisement } = require('./server/advertisement')
const { NethernetServer } = require('./nethernet')
const version = require("./protocol/version.json")
const debug = require('debug')('bedrockx')

class Server extends EventEmitter {
  constructor(options) {
    super()

    this.options = { protocolVersion: version.protocolVersion, version: version.gameVersion, ...options }

    this.transportServer = NethernetServer
    this.advertisement = new NethernetServerAdvertisement({
      motd: this.options.motd ?? 'BedrockX',
      levelName: this.options.levelName ?? 'BedrockX',
      playersMax: this.options.maxPlayers ?? 3,
      protocol: this.options.protocolVersion ?? version.protocolVersion,
      gameVersion: this.options.version
    })
    
    this.batchHeader = null
    this.disableEncryption = true

    this.serializer = createSerializer()
    this.deserializer = createDeserializer()
    /** @type {Object<string, Player>} */
    this.clients = {}
    this.clientCount = 0

    this.setCompressor(this.options.compressionAlgorithm, this.options.compressionLevel, this.options.compressionThreshold)
  }

  setCompressor(algorithm, level = 1, threshold = 256) {
    switch (algorithm) {
      case 'none':
        this.compressionAlgorithm = 'none'
        this.compressionLevel = 0
        this.compressionHeader = 255
        break
      case 'snappy':
        this.compressionAlgorithm = 'snappy'
        this.compressionLevel = level
        this.compressionThreshold = threshold
        this.compressionHeader = 1
        break
      case 'deflate':
      default:
        this.compressionAlgorithm = 'deflate'
        this.compressionLevel = algorithm === 'deflate' ? level : 7
        this.compressionThreshold = algorithm === 'deflate' ? threshold : 512
        this.compressionHeader = 0
        break
    }
  }

  onOpenConnection = (conn) => {
    const player = new Player(this, conn)
    this.clients[conn.address] = player
    this.clientCount++
    this.emit('connect', player)
  }

  onCloseConnection = (conn, reason) => {
    const client = this.clients[conn.address]
    if (!client) return
    client.close(reason)
    delete this.clients[conn.address]
    this.clientCount--
  }

  onEncapsulated = (buffer, address) => {
    const client = this.clients[address]
    if (!client) return

    try {
      client.handle(buffer)
    } catch (e) {
      client.listenerCount('error') ? client.emit('error', e) : debug(e)
    }
  }

  getAdvertisement() {
    if (this.options.advertisementFn) return this.options.advertisementFn()
    this.advertisement.playersOnline = this.clientCount
    return this.advertisement
  }

  async listen() {
    const { host, port, extraPorts, maxPlayers, signalling, token, ecdhKeyPair } = this.options
    this.transport = new this.transportServer({ host, port, extraPorts, maxPlayers, signalling, token, ecdhKeyPair }, this)

    try {
      await this.transport.listen()
    } catch (e) {
      this.transport = null
      throw e
    }

    this.transport.onOpenConnection = this.onOpenConnection
    this.transport.onCloseConnection = this.onCloseConnection
    this.transport.onEncapsulated = this.onEncapsulated
    this.transport.onClose = (reason) => this.close(reason || 'Transport closed')

    clearInterval(this.serverTimer)
    this.serverTimer = setInterval(() => this.transport?.updateAdvertisement(), 1000)

    return { host, port }
  }

  async close(disconnectReason = 'Server closed') {
    this.emit('close', disconnectReason)
    for (const caddr in this.clients) this.clients[caddr].disconnect(disconnectReason)

    clearInterval(this.serverTimer)
    this.serverTimer = null
    this.clients = {}
    this.clientCount = 0

    this.transport?.close()
    this.transport = null
  }
}

module.exports = { Server }