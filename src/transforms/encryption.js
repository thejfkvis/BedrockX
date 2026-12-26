const crypto = require('crypto')
const Zlib = require('zlib')

const AVAILABLE_CIPHERS = new Set(crypto.getCiphers())
const INFLATE_OPTIONS = { chunkSize: 32768 }

function createCipher(secret, initialValue, cipherAlgorithm) {
  if (AVAILABLE_CIPHERS.has(cipherAlgorithm)) return crypto.createCipheriv(cipherAlgorithm, secret, initialValue)
}

function createDecipher(secret, initialValue, cipherAlgorithm) {
  if (AVAILABLE_CIPHERS.has(cipherAlgorithm)) return crypto.createDecipheriv(cipherAlgorithm, secret, initialValue)
}

function computeCheckSum(packetPlaintext, sendCounter, secretKeyBytes) {
  const counterBuffer = Buffer.allocUnsafe(8)
  counterBuffer.writeBigInt64LE(sendCounter, 0)

  const hash = crypto.createHash('sha256').update(counterBuffer).update(packetPlaintext).update(secretKeyBytes).digest();

  return hash.subarray(0, 8);
}

function createEncryptor(client, iv) {
  client.cipher = createCipher(client.secretKeyBytes, iv.subarray(0, 12), 'aes-256-gcm')
  client.sendCounter = client.sendCounter || 0n

  function process(chunk) {
    const compressedData = Zlib.deflateRawSync(chunk, { level: client.compressionLevel })
    const plaintext = Buffer.allocUnsafe(compressedData.length + 1)

    plaintext[0] = 0
    compressedData.copy(plaintext, 1)

    const checksum = computeCheckSum(plaintext, client.sendCounter, client.secretKeyBytes)

    const packet = Buffer.allocUnsafe(plaintext.length + checksum.length)
    plaintext.copy(packet, 0)
    checksum.copy(packet, plaintext.length)

    client.sendCounter++
    client.cipher.write(packet)
  }

  client.cipher.on('data', client.onEncryptedPacket)

  return (blob) => {
    process(blob)
  }
}

function createDecryptor(client, iv) {
  client.decipher = createDecipher(client.secretKeyBytes, iv.subarray(0, 12), 'aes-256-gcm')
  client.receiveCounter = client.receiveCounter || 0n

  function verify(chunk) {
    const packet = chunk.subarray(0, chunk.length - 8)
    const checksum = chunk.subarray(chunk.length - 8, chunk.length)
    const computedCheckSum = computeCheckSum(packet, client.receiveCounter, client.secretKeyBytes)
    client.receiveCounter++

    if (!checksum.equals(computedCheckSum)) {
      client.emit('error', Error(`Checksum mismatch ${checksum.toString('hex')} != ${computedCheckSum.toString('hex')}`))
      client.disconnect('disconnectionScreen.badPacket')
      return
    }

    let buffer

    switch (packet[0]) {
      case 0:
        buffer = Zlib.inflateRawSync(packet.subarray(1), INFLATE_OPTIONS)
        break
      case 255:
        buffer = packet.subarray(1)
        break
      default:
        buffer = Zlib.inflateRawSync(packet.subarray(1), INFLATE_OPTIONS)
        break
    }

    client.onDecryptedPacket(buffer)
  }

  client.decipher.on('data', verify)

  return (blob) => {
    client.decipher.write(blob)
  }
}

module.exports = { createCipher, createDecipher, createEncryptor, createDecryptor }