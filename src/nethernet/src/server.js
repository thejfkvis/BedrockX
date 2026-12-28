const dgram = require('node:dgram')
const http = require('node:http')
const crypto = require('node:crypto')
const os = require('node:os')

const { EventEmitter } = require('node:events')
const { Connection } = require('./connection')
const { PACKET_TYPE, createDeserializer, createSerializer } = require('./serializer')
const { SignalStructure, SignalType } = require('./signalling')
const { createAssertion, createPacketData, getRandomUint64, prepareSecurePacket, processSecurePacket, sealBuffer, wrapPacket, RESERVED } = require('./util')
const { RTCPeerConnection, RTCIceCandidate } = require('@roamhq/wrtc')
const { createServerIdentity } = require('../../bds/identity')

const loadServerKey = require("../../server/serverKey")

const PORT = 7551
const ACK_ID = 4

const waitForGathering = (peer, candidates = [], register = null, timeout = 1500) =>
  new Promise((resolve) => {
    if (peer.iceGatheringState === 'complete') return resolve()

    let finished = false
    let settleTimer = null

    const done = () => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      clearTimeout(settleTimer)
      peer.removeEventListener('icegatheringstatechange', onState)
      register?.(null)
      resolve()
    }

    const timer = setTimeout(done, timeout)

    const onState = () => {
      if (peer.iceGatheringState === 'complete') done()
    }

    const check = () => {
      if (finished) return
      // Once a reflexive or relay candidate exists, the answer has what NAT needs.
      // Wait a little for the remaining candidates, then stop instead of waiting
      // for a gathering-complete event this WebRTC build can fail to send.
      if (!candidates.some(c => /\btyp (srflx|relay)\b/.test(c))) return
      clearTimeout(settleTimer)
      settleTimer = setTimeout(done, 100)
    }

    register?.(check)
    peer.addEventListener('icegatheringstatechange', onState)
    check()
  })

const getCachedLocalAddresses = () => {
  const addresses = new Set(['127.0.0.1'])
  const interfaces = os.networkInterfaces()
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4') addresses.add(net.address)
    }
  }

  return addresses
}

const LOCAL_IPS = getCachedLocalAddresses()

const setBounded = (map, key, value) => {
  if (map.has(key)) map.delete(key)

  map.set(key, value)

  if (map.size > 4096) map.delete(map.keys().next().value)
}

class Server extends EventEmitter {
  constructor(networkId = getRandomUint64(), options = {}) {
    super()
    this.networkId = BigInt(networkId)
    this.port = options.port ?? PORT
    this.extraPorts = options.extraPorts ?? []
    this.boundPorts = []
    this.httpPorts = []
    this.httpServers = []
    this.httpCounter = 0
    this.serverInfo = {}
    this.identityKey = loadServerKey() ?? crypto.generateKeyPairSync("ec", { namedCurve: "secp384r1" })
    this.token = options.token
    this.ecdhKeyPair = this.identityKey;
    this.maxConnections = options.maxConnections ?? Infinity
    this.credentials = []
    this.serializer = createSerializer()
    this.deserializer = createDeserializer()
    this.advertisement = Buffer.alloc(0)
    this.addresses = new Map()
    this.wrappers = new Map()
    this.messageIds = new Map()
    this.legacyIds = process.env.BULLET_NN_LEGACY_IDS === '1'
    this.plainReplies = process.env.BULLET_NN_PLAIN_REPLY === '1'
    this.connections = new Map()
    this.socket = null
    this.socket6 = null
    this.extraSockets = []
  }

  listen() {
    const onMessage = (buffer, rinfo) => {
      try {
        this.processPacket(buffer, rinfo)
      } catch (e) {
        this.emit('error', e)
      }
    }

    this.socket6 = dgram.createSocket({ type: 'udp6' })
    this.socket6.on('message', onMessage)
    this.socket6.on('error', (e) => this.emit('error', e))
    this.socket6.bind(0, '::1')

    const bindPort = (port, required) =>
      new Promise((resolve, reject) => {
        const socket = dgram.createSocket({ type: 'udp4', reuseAddr: true })
        socket.on('message', (buffer, rinfo) => onMessage(buffer, { ...rinfo, socket }))

        const onBindError = (e) => {
          try {
            socket.close()
          } catch { }

          if (required) return reject(e)

          resolve(null)
        }

        socket.once('error', onBindError)

        socket.bind(port, () => {
          socket.setBroadcast(true)

          socket.off('error', onBindError)
          socket.on('error', (e) => this.emit('error', e))

          this.boundPorts.push(port)
          resolve(socket)
        })
      })

    return (async () => {
      try {
        this.socket = await bindPort(this.port, true)

        for (const port of this.extraPorts) {
          if (port === this.port) continue

          const socket = await bindPort(port, false)
          if (socket) this.extraSockets.push(socket)
        }

        const uniquePorts = [
          this.port,
          ...this.extraPorts.filter((p) => p !== this.port),
        ]

        await Promise.all(uniquePorts.map((p) => this.listenHttp(p)))
      } catch (e) {
        this.close()
        throw e
      }
    })()
  }

  listenHttp(port) {
    return new Promise((resolve) => {
      const server = http.createServer(this.handleHttp)
      server.once('error', () => resolve())
      server.listen(port, () => {
        server.on('error', (e) => this.emit('error', e))
        this.httpServers.push(server)
        this.httpPorts.push(port)
        resolve()
      })
    })
  }

  setServerInfo(info) {
    this.serverInfo = info
  }

  handleHttp = (req, res) => {
    const send = (status, type, body) => {
      res.writeHead(status, {
        'content-type': type,
        'content-length': Buffer.byteLength(body),
      })

      res.end(body)
    }

    let path
    try {
      path = new URL(req.url, 'http://relay').pathname.replace(/\/+$/, '')
    } catch {
      return send(400, 'text/plain', 'bad request')
    }

    if (req.method === 'GET' && path === '/v1/join') return send(200, 'application/json', JSON.stringify(this.serverInfo))

    const match = path.match(/^\/v1\/join\/([^/]+)$/)
    if (req.method === 'POST' && match) {
      const chunks = []
      let size = 0

      req.on('data', (chunk) => {
        size += chunk.length

        if (size > 262144) {
          chunks.length = 0
          req.destroy()
          return
        }

        chunks.push(chunk)
      })

      req.on('end', () => {
        let clientId
        try {
          clientId = decodeURIComponent(match[1])
        } catch {
          return send(400, 'text/plain', 'bad request')
        }

        this.handleHttpOffer(clientId, Buffer.concat(chunks).toString('utf8')).then((answer) => send(200, 'application/sdp', answer)).catch((e) => send(500, 'text/plain', e.message))
      })

      return
    }

    send(404, 'text/plain', 'not found')
  }

  handleHttpOffer(clientId, offer) {
    const id = `http-${clientId}-${++this.httpCounter}`

    return this.handleOffer(id, { data: offer, connectionId: id }, null, { gatherAll: true }).catch((e) => {
      const connection = this.connections.get(id)
      if (connection) {
        this.connections.delete(id)
        try { connection.close() } catch { }
      }

      throw e
    })
  }

  send(buffer, rinfo) {
    const isLocal = rinfo.port === this.port && LOCAL_IPS.has(rinfo.address)

    if (isLocal || rinfo.family === 'IPv6') {
      this.socket6.send(buffer, rinfo.port, isLocal ? '::1' : rinfo.address)
    } else {
      ;(rinfo.socket ?? this.socket).send(buffer, rinfo.port, rinfo.address)
    }
  }

  setAdvertisement(buffer) {
    this.advertisement = buffer
  }

  processPacket(buffer, rinfo) {
    const packet = processSecurePacket(buffer, this.deserializer)
    if (!packet || packet.name === ACK_ID) return

    const senderId = packet.params?.sender_id
    if (senderId === undefined) return

    const parsedSenderId = BigInt(senderId)
    if (parsedSenderId === this.networkId) return

    if (packet.wrapper) {
      setBounded(this.wrappers, parsedSenderId, packet.wrapper)

      if (!this.plainReplies) this.sendAck(parsedSenderId, packet.wrapper, rinfo)
    }

    switch (packet.name) {
      case 'discovery_request':
        if (!this.addresses.has(parsedSenderId)) this.emit('discovery', parsedSenderId, rinfo)

        setBounded(this.addresses, parsedSenderId, rinfo)

        this.sendDiscoveryResponse(rinfo)
        break
      case 'discovery_message': {
        const data = packet.params.data
        if (!data || data === 'Ping') return

        setBounded(this.addresses, parsedSenderId, rinfo)

        const signal = SignalStructure.fromString(data)
        signal.networkId = parsedSenderId

        this.handleSignal(signal, (reply) => this.sendDiscoveryMessage(parsedSenderId, reply))
        break
      }
    }
  }

  handleSignal(signal, reply) {
    const id = String(signal.connectionId)
    switch (signal.type) {
      case SignalType.ConnectRequest:
        this.handleOffer(id, signal, reply).catch((e) => {
          this.emit('error', e)

          this.connections.get(id)?.close()
          this.connections.delete(id)

          reply(new SignalStructure(SignalType.ConnectError, signal.connectionId, 1, this.networkId, signal.serverNetworkId))
        })
        break
      case SignalType.CandidateAdd: {
        const peer = this.connections.get(id)
        if (!peer) return

        peer.rtcConnection.remoteDescription ? this.addCandidate(peer.rtcConnection, signal.data) : peer.pendingCandidates.push(signal.data)
        break
      }
      case SignalType.ConnectError:
        this.connections.get(id)?.close()
        this.connections.delete(id)
        break
    }
  }

  async handleOffer(id, signal, reply, options = {}) {
    if (this.connections.has(id)) return
    if (this.connections.size >= this.maxConnections) {
      if (!reply) throw new Error('Server is full')

      reply(new SignalStructure(SignalType.ConnectError, signal.connectionId, 1, this.networkId, signal.serverNetworkId))

      return
    }

    const rtcConnection = new RTCPeerConnection({
      iceServers: this.credentials,
      bundlePolicy: 'max-bundle'
    })

    const connection = new Connection({ emit: (event, buffer) => this.emit(event, buffer, id) }, id, rtcConnection)
    connection.pendingCandidates = []

    this.connections.set(id, connection)

    const gatheredCandidates = []
    let onCandidate = null

    let opened = false
    const teardownCon = (reason) => {
      if (this.connections.get(id) !== connection) return
      this.connections.delete(id)

      connection.pendingCandidates = []
      rtcConnection.ondatachannel = null
      rtcConnection.onicecandidate = null
      rtcConnection.onconnectionstatechange = null

      try {
        connection.close()
        rtcConnection.close()
      } catch { }

      if (opened) this.emit("closeConnection", connection, reason)
    }

    rtcConnection.ondatachannel = ({ channel }) => {
      switch (channel.label) {
        case "ReliableDataChannel":
          connection.setChannels(channel, null)

          channel.onopen = () => {
            opened = true;
            connection.flushQueue()
            this.emit("openConnection", connection)
          }

          channel.onclose = () => teardownCon("Reliable channel closed")
          break;
        case "UnreliableDataChannel":
          connection.setChannels(null, channel)
          break;
      }
    }

    rtcConnection.onicecandidate = (event) => {
      if (!event.candidate) return

      const candidate = event.candidate.candidate
      if (candidate.includes('tcp') || candidate.includes('::1') || candidate.includes('127.0.0.1')) return

      if (options.gatherAll) {
        gatheredCandidates.push(candidate)
        onCandidate?.()
      }

      if (!reply) return

      reply(new SignalStructure(SignalType.CandidateAdd, signal.connectionId, candidate, this.networkId, signal.serverNetworkId))
    }

    rtcConnection.onconnectionstatechange = () => {
      const state = rtcConnection.connectionState
      if (['closed', 'disconnected', 'failed'].includes(state)) teardownCon(state)
    }

    let offer = String(signal.data).replace(/^a=identity:.*\r?\n/m, '').replace(/\r?\n/g, '\r\n')
    if (!offer.endsWith('\r\n')) offer += '\r\n'

    await rtcConnection.setRemoteDescription({ type: 'offer', sdp: offer })

    for (const candidate of connection.pendingCandidates) this.addCandidate(rtcConnection, candidate)
    connection.pendingCandidates = []

    const answer = await rtcConnection.createAnswer()
    if (options.gatherAll) {
      await rtcConnection.setLocalDescription(answer)
      await waitForGathering(rtcConnection, gatheredCandidates, (fn) => { onCandidate = fn })

      return createServerIdentity(rtcConnection.localDescription?.sdp ?? answer.sdp, this.identityKey)
    }

    let sdp = answer.sdp.replace(/^o=.*$/m, `o=- ${this.networkId} 2 IN IP4 127.0.0.1`)

    const fingerprint = sdp.match(/^a=fingerprint:sha-256\s+(.*)$/m)
    if (fingerprint && this.token && this.ecdhKeyPair) {
      const assertion = await createAssertion(fingerprint[1], this.token, this.ecdhKeyPair)

      sdp = sdp.replace(/^(a=fingerprint:sha-256\s+.*)$/m, `$1\na=identity:${assertion}`)
    }

    await rtcConnection.setLocalDescription({ type: 'answer', sdp })

    reply(new SignalStructure(SignalType.ConnectResponse, signal.connectionId, sdp, this.networkId, signal.serverNetworkId))
  }

  addCandidate(rtcConnection, candidate) {
    rtcConnection.addIceCandidate(new RTCIceCandidate({ candidate: String(candidate).replace(/^a=/, ''), sdpMid: '0', sdpMLineIndex: 0, })).catch((e) => this.emit('error', e))
  }

  sendDiscoveryResponse(rinfo) {
    const packetData = createPacketData('discovery_response', PACKET_TYPE.DISCOVERY_RESPONSE, this.networkId, {
      data: this.advertisement.toString('hex')
    })

    this.send(prepareSecurePacket(this.serializer, packetData), rinfo)
  }

  sendAck(recipientId, wrapper, rinfo) {
    const buffer = Buffer.alloc(44)
    buffer.writeUInt16LE(buffer.length, 0)
    buffer.writeUInt16LE(ACK_ID, 2)
    buffer.writeBigUInt64LE(this.networkId, 4)
    RESERVED.copy(buffer, 12)
    buffer.writeBigUInt64LE(BigInt(recipientId), 20)
    this.legacyIds ? RESERVED.copy(buffer, 28) : wrapper.copy(buffer, 28, 24, 32)
    wrapper.copy(buffer, 36, 32, 40)
    this.send(sealBuffer(buffer), rinfo)
  }

  sendDiscoveryMessage(recipientId, signal) {
    const rinfo = this.addresses.get(recipientId)
    if (!rinfo || !this.socket) return

    const packetData = createPacketData('discovery_message', PACKET_TYPE.DISCOVERY_MESSAGE, this.networkId, {
      recipient_id: recipientId,
      data: signal.toString(),
    })

    const wrapper = this.plainReplies ? null : this.wrappers.get(recipientId)
    if (!wrapper) return this.send(prepareSecurePacket(this.serializer, packetData), rinfo)

    const prefix = Buffer.alloc(40)
    prefix.writeBigUInt64LE(this.networkId, 0)
    RESERVED.copy(prefix, 8)
    prefix.writeBigUInt64LE(BigInt(recipientId), 16)

    if (this.legacyIds) {
      wrapper.copy(prefix, 24, 8, 16)
    } else {
      const next = (this.messageIds.get(recipientId) ?? 0n) + 1n
      setBounded(this.messageIds, recipientId, next)
      prefix.writeBigUInt64LE(next, 24)
    }

    wrapper.copy(prefix, 32, 32, 40)

    const buffer = wrapPacket(this.serializer.createPacketBuffer(packetData), prefix)

    this.send(sealBuffer(buffer), rinfo)
  }

  close() {
    for (const connection of this.connections.values()) {
      try { connection.close() } catch { }
    }

    this.connections.clear()
    try { this.socket?.close() } catch { }

    for (const server of this.httpServers) {
      try {
        server.close()
        server.closeAllConnections?.()
      } catch { }
    }

    this.httpServers = []
    this.httpPorts = []

    for (const socket of this.extraSockets ?? []) {
      try { socket.close() } catch { }
    }

    try { this.socket6?.close() } catch { }
    this.socket = null
    this.socket6 = null

    this.addresses.clear()
    this.wrappers.clear()
    this.messageIds.clear()
    this.extraSockets = []
  }
}

module.exports = { Server }
