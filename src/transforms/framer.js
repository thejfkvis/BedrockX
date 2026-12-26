const [readVarInt, writeVarInt, sizeOfVarInt] = require('protodef').types.varint
const zlib = require('zlib')
const loadSnappy = () => {
  try {
    return require('snappy')
  } catch {
    throw new Error('The server uses snappy compression. Run "npm install" in the relay folder to install it.')
  }
}

class Framer {
  constructor(client) {
    // Encoding
    this.packets = []
    this.updateCompressionSettings(client)
  }

  updateCompressionSettings(client) {
    this.batchHeader = client.batchHeader
    this.compressor = client.compressionAlgorithm || 'none'
    this.compressionLevel = client.compressionLevel
    this.compressionThreshold = client.compressionThreshold
    this.compressionHeader = client.compressionHeader || 0
    this.writeCompressor = Boolean(true && client.compressionReady)
  }

  // No compression in base class
  compress(buffer) {
    switch (this.compressor) {
      case 'deflate': return zlib.deflateRawSync(buffer, { level: this.compressionLevel })
      case 'snappy': return loadSnappy().compressSync(buffer)
      case 'none': return buffer
    }
  }

  static decompress(algorithm, buffer) {
    switch (algorithm) {
      case 0:
      case 'deflate':
        return zlib.inflateRawSync(buffer, { chunkSize: 32768 })
      case 1:
      case 'snappy':
        return loadSnappy().uncompressSync(buffer)
      case 'none':
      case 255:
        return buffer
      default: throw Error('Unknown compression type ' + algorithm)
    }
  }

  static decode(client, buf) {
    if (client.batchHeader && buf[0] !== client.batchHeader) throw Error(`bad batch packet header, received: ${buf[0]}, expected: ${client.batchHeader}`)
    const buffer = buf.subarray(client.batchHeader ? 1 : 0)

    let decompressed

    if (client.compressionReady) {
      decompressed = this.decompress(buffer[0], buffer.subarray(1))
    } else {
      try {
        decompressed = this.decompress(client.compressionAlgorithm, buffer)
      } catch (e) {
        decompressed = buffer
      }
    }

    return Framer.getPackets(decompressed)
  }

  encode() {
    const buf = this.packets.length === 1 ? this.packets[0] : Buffer.concat(this.packets)
    const shouldCompress = buf.length > this.compressionThreshold
    const body = shouldCompress ? this.compress(buf) : buf

    const hasBatchHeader = Boolean(this.batchHeader)
    const hasCompressor = this.writeCompressor
    if (!hasBatchHeader && !hasCompressor) return body

    const header = Buffer.allocUnsafe((hasBatchHeader ? 1 : 0) + (hasCompressor ? 1 : 0))
    let offset = 0
    if (hasBatchHeader) header[offset++] = this.batchHeader
    if (hasCompressor) header[offset++] = shouldCompress ? this.compressionHeader : 255

    const result = Buffer.allocUnsafe(offset + body.length)
    header.copy(result, 0)
    body.copy(result, offset)

    return result
  }

  addEncodedPacket(chunk) {
    const varIntSize = sizeOfVarInt(chunk.byteLength)
    const buffer = Buffer.allocUnsafe(varIntSize + chunk.byteLength)

    writeVarInt(chunk.byteLength, buffer, 0)
    chunk.copy(buffer, varIntSize)

    this.packets.push(buffer)
  }

  flush() {
    this.packets.length = 0
  }

  getBuffer() {
    return Buffer.concat(this.packets)
  }

  static getPackets(buffer) {
    const packets = [];
    let offset = 0;

    while (offset < buffer.byteLength) {
      let value, size;

      try {
        ({ value, size } = readVarInt(buffer, offset));
      } catch {
        break;
      }

      if (!size || size < 0) break;
      offset += size;
      if (value < 0 || offset + value > buffer.byteLength) break;

      packets.push(buffer.subarray(offset, offset + value));
      offset += value;
    }

    return packets;
  }
}

module.exports = { Framer }