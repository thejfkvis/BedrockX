const dgram = require('node:dgram')

const { EventEmitter } = require('node:events')
const { Connection } = require('./connection')
const { PACKET_TYPE, createDeserializer, createSerializer } = require('./serializer')
const { SignalStructure, SignalType } = require('./signalling')
const { createAssertion, createPacketData, getRandomUint64, prepareSecurePacket, processSecurePacket } = require('./util')
const { RTCPeerConnection, RTCIceCandidate } = require('@roamhq/wrtc')

const PORT = 7551
const BROADCAST_ADDRESS = '255.255.255.255'

const toIceServers = (credentials) => {
  if (!Array.isArray(credentials)) return []
  const servers = []
  for (const item of credentials) {
    if (!item) continue
    const urls = Array.isArray(item.urls) ? item.urls : (typeof item.urls === 'string' ? [item.urls] : [])
    if (!urls.length) continue
    const server = { urls }
    if (item.username) server.username = item.username
    const credential = item.credential ?? item.password
    if (credential) server.credential = credential
    servers.push(server)
  }
  return servers
}

class Client extends EventEmitter {
  constructor(networkId, broadcastAddress = BROADCAST_ADDRESS, token, ecdhKeyPair, opts = {}) {
    super()

    this.serverNetworkId = networkId ?? null
    this.direct = Boolean(opts.direct)
    this.pendingCandidates = []
    this.discoveryPort = opts.port ?? PORT
    this.broadcastAddress = broadcastAddress
    this.token = token
    this.ecdhKeyPair = ecdhKeyPair
    this.networkId = getRandomUint64()
    this.connectionId = getRandomUint64()
    this.gatherAll = Boolean(opts.gatherAll)

    if (!this.gatherAll) {
      this.socket = dgram.createSocket('udp4')

      this.socket.on('message', (buffer, rinfo) => {
        try {
          this.processPacket(buffer, rinfo)
        } catch (e) {}
      })

      this.socket.on('error', (e) => this.emit('socketError', e))
      this.socket.bind(() => this.socket.setBroadcast(true))
    }

    this.serializer = createSerializer()
    this.deserializer = createDeserializer()

    this.responses = new Map()
    this.addresses = new Map()
    this.signalHandler = (signal) => this.sendDiscoveryMessage(signal)

    this.running = false
    if (!this.gatherAll) {
      this.sendDiscoveryRequest()

      this.pingInterval = setInterval(() => this.sendDiscoveryRequest(), 2000)
    }
  }

  handleCandidate(signal) {
    const raw = typeof signal.data === 'string' ? signal.data : signal.data?.candidate
    const candidate = String(raw ?? '').trim().replace(/^a=/, '')
    if (!candidate) return

    if (!this.rtcConnection?.remoteDescription) {
      this.pendingCandidates.push(candidate)

      return
    }

    this.addCandidate(candidate)
  }

  addCandidate(candidate) {
    this.rtcConnection.addIceCandidate(new RTCIceCandidate({ candidate, sdpMid: '0', sdpMLineIndex: 0 })).catch(() => { })
  }

  async handleAnswer(signal) {
    if (!this.rtcConnection) return

    const state = this.rtcConnection.signalingState
    if (state === 'stable' || state === 'closed') return

    let sdp = String(signal.data).replace(/^a=identity:.*\r?\n/m, '').replace(/\r?\n/g, '\r\n')
    if (!sdp.endsWith('\r\n')) sdp += '\r\n'

    try {
      await this.rtcConnection.setRemoteDescription({ type: 'answer', sdp })
    } catch (e) {
      this.emit('disconnect', this.connectionId, `answer rejected: ${e.message}`)
      return
    }

    const queued = this.pendingCandidates
    this.pendingCandidates = []

    for (const candidate of queued) this.addCandidate(candidate)
  }

  async createAssertion(fingerprint, token) {
    return createAssertion(fingerprint, token, this.ecdhKeyPair)
  }

  async createOffer() {
    this.rtcConnection = new RTCPeerConnection({ iceServers: toIceServers(this.credentials), bundlePolicy: 'max-bundle', ...(this.gatherAll ? { rtcpMuxPolicy: 'require' } : {}) })
    this.connection = new Connection(this, this.connectionId, this.rtcConnection)

    const reliable = this.rtcConnection.createDataChannel('ReliableDataChannel', { ordered: true })
    const unreliable = this.rtcConnection.createDataChannel('UnreliableDataChannel', { ordered: false, maxRetransmits: 0 })
    this.connection.setChannels(reliable, unreliable)

    this.rtcConnection.onicecandidate = (event) => {
      if (!event.candidate || this.gatherAll) return

      if (event.candidate.candidate.includes("tcp") || event.candidate.candidate.includes("::1") || event.candidate.candidate.includes("127.0.0.1")) return;

      this.signalHandler(new SignalStructure(SignalType.CandidateAdd, this.connectionId, event.candidate.candidate, this.networkId, this.serverNetworkId))
    }

    this.rtcConnection.onconnectionstatechange = () => {
      const state = this.rtcConnection?.connectionState

      switch (state) {
        case "connected":
          this.emit('connected', this.connection)
          break;
        case "closed":
        case "disconnected":
        case "failed":
          this.emit('disconnect', this.connectionId, state)
          break;
      }
    }

    if (this.gatherAll) return await this.sendGatheredOffer()

    const offer = await this.rtcConnection.createOffer()
    const baseSdp = offer.sdp ?? ''

    const fingerprint = baseSdp.match(/^a=fingerprint:sha-256\s+(.*)$/m);
    const fingerprintValue = fingerprint[1];

    let sdp = baseSdp.replace(/^o=.*$/m, `o=- ${this.networkId} 2 IN IP4 127.0.0.1`);

    if (fingerprintValue) {
      const assertion = await this.createAssertion(fingerprintValue, this.token);

      sdp = sdp.replace(/^(a=fingerprint:sha-256\s+.*)$/m, `$1\na=identity:${assertion}`);
    }

    const localDescription = { type: offer.type, sdp }

    await this.rtcConnection.setLocalDescription(localDescription);
    this.signalHandler(new SignalStructure(SignalType.ConnectRequest, this.connectionId, sdp, this.networkId, this.serverNetworkId))
  }

  waitForIceGathering(timeout = 15000) {
    const peer = this.rtcConnection

    return new Promise((resolve) => {
      if (peer.iceGatheringState === 'complete') return resolve()

      const timer = setTimeout(() => {
        peer.removeEventListener('icegatheringstatechange', onState)
        resolve()
      }, timeout)

      const onState = () => {
        if (peer.iceGatheringState !== 'complete') return
        clearTimeout(timer)
        peer.removeEventListener('icegatheringstatechange', onState)
        resolve()
      }

      peer.addEventListener('icegatheringstatechange', onState)
    })
  }

  async sendGatheredOffer() {
    const offer = await this.rtcConnection.createOffer()
    await this.rtcConnection.setLocalDescription(offer)

    await this.waitForIceGathering()

    const base = this.rtcConnection.localDescription?.sdp || offer.sdp || ''
    const fingerprint = base.match(/^a=fingerprint:sha-256\s+([^\r\n]+)/m)?.[1]

    let sdp = base
    if (fingerprint && this.token && this.ecdhKeyPair) {
      const assertion = await this.createAssertion(fingerprint, this.token)
      const lines = base.split(/\r?\n/).filter(l => l && !/^a=candidate:\S+ \d+ tcp /i.test(l))
      const media = lines.findIndex(l => l.startsWith('m='))
      lines.splice(media, 0, `a=fingerprint:sha-256 ${fingerprint}`, `a=identity:${assertion}`)
      sdp = lines.filter((l, i) => i <= media + 1 || !l.startsWith('a=fingerprint:')).join('\r\n') + '\r\n'
    }

    this.signalHandler(new SignalStructure(SignalType.ConnectRequest, this.connectionId, sdp, this.networkId, this.serverNetworkId))
  }

  processPacket(buffer, rinfo) {
    const parsedPacket = processSecurePacket(buffer, this.deserializer)

    switch (parsedPacket.name) {
      case 'discovery_request':
        break
      case 'discovery_response':
        this.handleResponse(parsedPacket, rinfo)
        break
      case 'discovery_message':
        this.handleMessage(parsedPacket)
        break
      default:
        throw new Error('Unknown packet type')
    }
  }

  handleResponse(packet, rinfo) {
    const senderId = BigInt(packet.params.sender_id)
    this.addresses.set(senderId, rinfo)
    this.responses.set(senderId, packet.params)

    if (this.direct && this.serverNetworkId == null) {
      this.serverNetworkId = senderId
      this.emit('discovered', senderId, packet.params)
    }

    this.emit('pong', packet.params)
  }

  handleMessage(packet) {
    const data = packet.params.data
    if (data === 'Ping') return

    const signal = SignalStructure.fromString(data)
    signal.networkId = BigInt(packet.params.sender_id)

    this.handleSignal(signal)
  }

  handleSignal(signal) {
    switch (signal.type) {
      case SignalType.ConnectResponse:
        this.handleAnswer(signal)
        break
      case SignalType.CandidateAdd:
        if (signal.networkId === this.serverNetworkId) signal.networkId = this.networkId

        this.handleCandidate(signal)
        break
      case SignalType.ConnectError:
        this.emit('disconnect', this.connectionId, `host refused the connection (CONNECTERROR ${signal.data})`)
        break
    }
  }

  sendDiscoveryRequest() {
    if (!this.socket) return
    const packetData = createPacketData('discovery_request', PACKET_TYPE.DISCOVERY_REQUEST, this.networkId)
    const packetToSend = prepareSecurePacket(this.serializer, packetData)
    this.socket.send(packetToSend, this.discoveryPort, this.broadcastAddress, (err) => {
      if (err && !this.reportedSendError) this.reportedSendError = true
    })
  }

  sendDiscoveryMessage(signal) {
    const recipientId = BigInt(signal.serverNetworkId ?? signal.networkId)
    const rinfo = this.addresses.get(recipientId)
    if (!rinfo) return

    const packetData = createPacketData('discovery_message', PACKET_TYPE.DISCOVERY_MESSAGE, this.networkId, {
      recipient_id: recipientId,
      data: signal.toString()
    })

    const packetToSend = prepareSecurePacket(this.serializer, packetData)
    this.socket.send(packetToSend, rinfo.port, rinfo.address)
  }

  waitForDiscovery(timeout = 15000) {
    return new Promise((resolve, reject) => {
      if (this.serverNetworkId != null) return resolve()
        
      const timer = setTimeout(() => {
        this.off('discovered', onFound)
        reject(new Error(`No NetherNet discovery response from ${this.broadcastAddress}:${this.discoveryPort} (check the ip/port and that the server is reachable over UDP)`))
      }, timeout)

      const onFound = () => {
        clearTimeout(timer)
        resolve()
      }

      this.once('discovered', onFound)
    })
  }

  async connect() {
    this.running = true
    if (this.serverNetworkId == null) await this.waitForDiscovery()

    await this.createOffer()
  }

  send(buffer) {
    this.connection.send(buffer)
  }

  ping() {
    this.running = true

    this.sendDiscoveryRequest()
  }

  close(reason) {
    if (!this.running) return
    clearInterval(this.pingInterval)
    this.connection?.close()
    this.socket?.close()
    this.connection = null
    this.running = false
    this.removeAllListeners()
  }
}

module.exports = { Client }