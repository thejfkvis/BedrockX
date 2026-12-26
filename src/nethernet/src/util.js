const { encrypt, calculateChecksum, decrypt } = require('./crypto')
const { CompactSign } = require("jose");

const getRandomUint64 = () => {
  const high = Math.floor(Math.random() * 0xFFFFFFFF)
  const low = Math.floor(Math.random() * 0xFFFFFFFF)

  return (BigInt(high) << 32n) | BigInt(low)
}

const RESERVED = Buffer.from([1, 0, 0, 0, 0, 0, 0, 0])

const createPacketData = (packetName, packetId, senderId, additionalParams = {}) => {
  return {
    name: packetName,
    params: {
      sender_id: senderId,
      reserved: Buffer.from(RESERVED),
      ...additionalParams
    }
  }
}
const sealBuffer = (buf) => {
  const checksum = calculateChecksum(buf)
  const encryptedData = encrypt(buf)

  return Buffer.concat([checksum, encryptedData])
}

const prepareSecurePacket = (serializer, packetData) => sealBuffer(serializer.createPacketBuffer(packetData))

const WRAPPER_ID = 3
const WRAPPER_FIXED_OFFSET = 44

const unwrapPacket = (raw) => {
  if (raw.length < 18 || raw.readUInt16LE(2) !== WRAPPER_ID) return null
  const outerSender = raw.readBigUInt64LE(4)

  const isInner = (pos) => {
    if (pos < 12 || pos + 14 > raw.length) return false
    if (raw.readUInt16LE(pos) !== raw.length - pos) return false
    if (raw.readUInt16LE(pos + 2) > 2) return false
    return raw.readBigUInt64LE(pos + 4) === outerSender
  }

  let offset = isInner(WRAPPER_FIXED_OFFSET) ? WRAPPER_FIXED_OFFSET : -1
  if (offset === -1) {
    for (let pos = 12; pos + 14 <= raw.length; pos++) {
      if (isInner(pos)) {
        offset = pos
        break
      }
    }
  }

  if (offset === -1) return null

  return { prefix: Buffer.from(raw.subarray(4, offset)), inner: Buffer.from(raw.subarray(offset)) }
}

const wrapPacket = (innerBuf, prefix) => {
  const inner = Buffer.from(innerBuf)
  inner.writeUInt16LE(inner.length, 0)
  const out = Buffer.alloc(4 + prefix.length + inner.length)
  out.writeUInt16LE(out.length, 0)
  out.writeUInt16LE(WRAPPER_ID, 2)
  prefix.copy(out, 4)
  inner.copy(out, 4 + prefix.length)
  return out
}

const processSecurePacket = (buffer, deserializer) => {
  if (buffer.length < 32) throw new Error('Packet is too short')

  const decryptedData = decrypt(buffer.subarray(32))
  const checksum = calculateChecksum(decryptedData)

  if (Buffer.compare(buffer.subarray(0, 32), checksum) !== 0) throw new Error('Checksum mismatch')
  const wrapped = unwrapPacket(decryptedData)
  if (wrapped) {
    const inner = deserializer.parsePacketBuffer(wrapped.inner)
    return { name: inner.data.name, params: inner.data.params, raw: decryptedData, wrapper: wrapped.prefix }
  }

  const packet = deserializer.parsePacketBuffer(decryptedData)

  return { name: packet.data.name, params: packet.data.params, raw: decryptedData }
}

const createAssertion = async (fingerprint, token, ecdhKeyPair) => {
  const payload = JSON.stringify({ fingerprint: [{ algorithm: "sha-256", digest: fingerprint }] });
  const jws = await new CompactSign(Buffer.from(payload)).setProtectedHeader({ alg: "ES384" }).sign(ecdhKeyPair.privateKey);
  const parts = jws.split(".");
  const fingerprints = `${parts[0]}..${parts[2]}`;

  const data = {
    assertion: JSON.stringify({
      fingerprints,
      token
    }),
    idp: {
      domain: "https://authorization.franchise.minecraft-services.net/",
      protocol: "default",
    }
  }

  return Buffer.from(JSON.stringify(data)).toString('base64')
}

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

module.exports = { getRandomUint64, createPacketData, prepareSecurePacket, processSecurePacket, createAssertion, sealBuffer, wrapPacket, toIceServers, RESERVED }