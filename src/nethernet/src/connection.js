const MAX_MESSAGE_SIZE = 50000; // 262143 IS MAX MESSAGE SIZE EXACT, lower because of larger packets

const ensureBuffer = (data) => {
  if (Buffer.isBuffer(data)) return data
  if (typeof data === 'string') return Buffer.from(data)
  if (data instanceof ArrayBuffer) return Buffer.from(data)
  if (ArrayBuffer.isView(data)) return Buffer.from(data.buffer, data.byteOffset, data.byteLength)

  throw new Error('Unsupported data type for RTC message')
}

class Connection {
  constructor(nethernet, address, rtcConnection) {
    this.nethernet = nethernet
    this.address = address
    this.rtcConnection = rtcConnection
    this.reliable = null
    this.unreliable = null
    this.promisedSegments = 0
    this.buf = null
    this.sendQueue = []
    this.closed = false
  }

  setChannels(reliable, unreliable) {
    if (reliable) {
      this.reliable = reliable
      this.reliable.binaryType = 'arraybuffer'
      this.reliable.onmessage = (event) => this.onChannelMessage(event.data)
      this.reliable.onopen = () => this.flushQueue()
      this.reliable.onclose = () => this.notifyClosed('Reliable channel closed')
      this.reliable.onerror = () => this.notifyClosed('Reliable channel error')
    }

    if (unreliable) {
      this.unreliable = unreliable
      this.unreliable.binaryType = 'arraybuffer'
      this.unreliable.onmessage = (event) => this.onUnreliableMessage(event.data)
      this.unreliable.onopen = () => this.flushQueue()
      this.unreliable.onclose = () => this.notifyClosed('Unreliable channel closed')
      this.unreliable.onerror = () => this.notifyClosed('Unreliable channel error')
    }
  }

  onChannelMessage(data) {
    try {
      this.handleMessage(data)
    } catch (e) {
      this.notifyClosed(e?.message ?? 'Invalid message')
    }
  }

  handleMessage(data) {
    data = ensureBuffer(data)

    if (data.length < 2) throw new Error('Unexpected EOF')

    const segments = data[0]
    data = data.subarray(1)

    if (this.promisedSegments > 0 && this.promisedSegments - 1 !== segments) throw new Error(`Invalid promised segments: expected ${this.promisedSegments - 1}, got ${segments}`)

    this.promisedSegments = segments
    this.buf = this.buf ? Buffer.concat([this.buf, data]) : data

    if (this.promisedSegments > 0) return

    const packet = this.buf
    this.buf = null
    this.nethernet.emit('encapsulated', packet)
  }

  onUnreliableMessage(data) {
    try {
      data = ensureBuffer(data)

      if (data.length < 2 || data[0] !== 0) return

      this.nethernet.emit('encapsulated', data.subarray(1))
    } catch (e) {
      this.notifyClosed(e?.message ?? 'invalid message')
    }
  }

  send(data) {
    const payload = ensureBuffer(data)

    if (this.closed) return 0

    if (!this.reliable || this.reliable.readyState === 'connecting') {
      this.sendQueue.push(payload)
      return 0
    }

    if (this.reliable.readyState !== 'open') return 0

    return this.sendNow(payload)
  }

  sendNow(payload) {
    if (this.closed || !this.reliable || this.reliable.readyState !== 'open') return false

    const length = payload.length
    if (length === 0) {
      this.reliable.send(Buffer.from([0]))
      return 0
    }

    if (length <= MAX_MESSAGE_SIZE) {
      const frame = Buffer.allocUnsafe(length + 1)
      frame[0] = 0
      payload.copy(frame, 1)
      this.reliable.send(frame)
      return length
    }

    const segments = Math.ceil(length / MAX_MESSAGE_SIZE)
    if (segments > 256) throw new Error('NetherNet message is too large')

    for (let i = 0; i < segments; i++) {
      const start = i * MAX_MESSAGE_SIZE
      const end = Math.min(start + MAX_MESSAGE_SIZE, length)
      const message = Buffer.allocUnsafe(1 + end - start)
      message[0] = segments - 1 - i
      payload.copy(message, 1, start, end)
      this.reliable.send(message)
    }

    return length
  }

  flushQueue() {
    if (this.closed || !this.reliable || this.reliable.readyState !== 'open' || this.sendQueue.length === 0) return

    const queued = this.sendQueue
    this.sendQueue = []
    for (let i = 0; i < queued.length; i++) this.sendNow(queued[i])
  }

  notifyClosed(reason = 'disconnected') {
    if (this.closed) return

    this.close()

    if (typeof this.nethernet.handleConnectionClosed === 'function') {
      this.nethernet.handleConnectionClosed(this, reason)
    } else if (typeof this.nethernet.emit === 'function') {
      this.nethernet.emit('disconnect', this.address, reason)
    }
  }

  close() {
    if (this.closed) return
    this.closed = true
    this.buf = null
    this.promisedSegments = 0
    this.sendQueue.length = 0

    const reliable = this.reliable
    const unreliable = this.unreliable
    this.reliable = null
    this.unreliable = null

    if (reliable) {
      reliable.onmessage = null
      reliable.onopen = null
      reliable.onclose = null
      reliable.onerror = null
      try { reliable.close() } catch { }
    }

    if (unreliable) {
      unreliable.onmessage = null
      unreliable.onopen = null
      unreliable.onclose = null
      unreliable.onerror = null
      try { unreliable.close() } catch { }
    }

    const rtcConnection = this.rtcConnection
    this.rtcConnection = null
    try { rtcConnection?.close() } catch { }
  }
}

module.exports = { Connection }