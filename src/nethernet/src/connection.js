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
    this.buf = Buffer.allocUnsafe(0)
    this.sendQueue = []
  }

  setChannels(reliable, unreliable) {
    if (reliable) {
      this.reliable = reliable
      this.reliable.binaryType = 'arraybuffer'
      this.reliable.onmessage = (event) => this.handleMessage(event.data)
      this.reliable.onopen = () => this.flushQueue()
    }

    if (unreliable) {
      this.unreliable = unreliable
      this.unreliable.binaryType = 'arraybuffer'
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

    this.nethernet.emit('encapsulated', this.buf)
    this.buf = null;
  }

  send(data) {
    const payload = ensureBuffer(data)

    if (!this.reliable || this.reliable.readyState === 'connecting') {
      this.sendQueue.push(payload)
      return 0
    }

    if (this.reliable.readyState === 'closed' || this.reliable.readyState === 'closing') return 0

    return this.sendNow(payload)
  }

  sendNow(data) {
    const payload = ensureBuffer(data)

    if (!this.reliable || this.reliable.readyState !== 'open') return false
    if (!this.unreliable || this.unreliable.readyState !== 'open') return false

    if (payload.length <= MAX_MESSAGE_SIZE) {
      const frame = Buffer.allocUnsafe(payload.length + 1)
      payload.copy(frame, 1)

      this.unreliable.send(frame)

      return payload.length
    }

    const segments = Math.ceil(payload.length / MAX_MESSAGE_SIZE)
    const buffers = Array(segments)

    for (let i = 0; i < segments; i++) buffers[i] = payload.subarray(i * MAX_MESSAGE_SIZE, Math.min((i + 1) * MAX_MESSAGE_SIZE, payload.length))

    for (let j = 0; j < buffers.length; j++) {
      const message = Buffer.allocUnsafe(1 + buffers[j].length)
      message[0] = segments - 1 - j
      buffers[j].copy(message, 1)
      this.reliable.send(message)
    }

    return payload.length
  }

  flushQueue() {
    const queued = this.sendQueue
    this.sendQueue = []
    for (let i = 0; i < queued.length; i++) this.sendNow(queued[i])
  }

  close() {
    this.reliable?.close()
    this.unreliable?.close()
    this.rtcConnection?.close()
  }
}

module.exports = { Connection }