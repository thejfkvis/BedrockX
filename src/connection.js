const { EventEmitter } = require('events')
const { Framer } = require('./transforms/framer')

const cipher = require('./transforms/encryption')

const ClientStatus = {
  Disconnected: 0,
  Connecting: 1,
  Authenticating: 2, // Handshaking
  Initializing: 3, // Authed, need to spawn
  Initialized: 4 // play_status spawn sent by server, client responded with SetPlayerInit packet
}

class Connection extends EventEmitter {
  #status = ClientStatus.Disconnected
  sendQ = []
  batch = new Framer(this)

  get status() {
    return this.#status
  }

  set status(val) {
    this.emit('status', val)
    this.#status = val
  }

  startEncryption(iv) {
    if (this.disableEncryption) return
    this.encryptionEnabled = true
    this.decrypt = cipher.createDecryptor(this, iv)
    this.encrypt = cipher.createEncryptor(this, iv)
  }

  createPacketId(packetId, targetId = 0, senderId = 0) {
    return (packetId & 1023) | ((targetId & 3) << 10) | ((senderId & 3) << 12);
  }

  parsePacketId(packetId) {
    return {
      PacketId: packetId & 1023,
      TargetId: (packetId >> 10) & 3,
      SenderId: (packetId >> 12) & 3
    }
  }

  parseBuffer(buffer) {
    const { value, bytesRead } = this.readVarInt(buffer);
    const { PacketId, TargetId, SenderId } = this.parsePacketId(value);

    if (PacketId === value) {
      return {
        PacketId,
        TargetId,
        SenderId,
        Buffer: buffer
      };
    }

    const header = this.encodeVarInt(PacketId);
    const payload = buffer.subarray(bytesRead);
    const result = Buffer.allocUnsafe(header.length + payload.length);
    header.copy(result, 0);
    payload.copy(result, header.length);

    return {
      PacketId,
      TargetId,
      SenderId,
      Buffer: result
    }
  }

  readVarInt(buffer) {
    let value = 0, shift = 0, bytesRead = 0;

    while (true) {
      const byte = buffer[bytesRead++];
      value |= (byte & 0x7f) << shift;
      if (!(byte & 0x80)) return { value, bytesRead };
      shift += 7;
    }
  }

  encodeVarInt(value) {
    value >>>= 0;
    const size = value < 0x80 ? 1 : value < 0x4000 ? 2 : value < 0x200000 ? 3 : value < 0x10000000 ? 4 : 5;
    const buffer = Buffer.allocUnsafe(size);
    let offset = 0;

    while (value >= 0x80) {
      buffer[offset++] = (value & 0x7f) | 0x80;
      value >>>= 7;
    }

    buffer[offset] = value;
    return buffer;
  }

  prepareBuffer(name, params, targetId = 0, senderId = 0) {
    const buffer = this.serializer.createPacketBuffer({ name, params });
    const { value: packetId, bytesRead } = this.readVarInt(buffer);

    const id = this.createPacketId(packetId, targetId, senderId)
    const header = this.encodeVarInt(id);
    const payload = buffer.subarray(bytesRead);
    const result = Buffer.allocUnsafe(header.length + payload.length);
    header.copy(result, 0);
    payload.copy(result, header.length);

    return result
  }

  write(name, params, targetId = 0, senderId = 0) {
    if (!this.batch?.addEncodedPacket) return

    try {
      this.batch.addEncodedPacket(this.prepareBuffer(name, params, targetId, senderId))
    } catch (error) {
      console.error(error)
    }

    this.encryptionEnabled ? this.sendEncryptedBatch(this.batch) : this.sendDecryptedBatch(this.batch)
  }

  sendBuffer(buffer) {
    if (!this.batch?.addEncodedPacket) return

    try {
      this.batch.addEncodedPacket(buffer)
    } catch (error) {
      console.error(error)
    }

    this.encryptionEnabled ? this.sendEncryptedBatch(this.batch) : this.sendDecryptedBatch(this.batch)
  }

  sendDecryptedBatch(batch) {
    this.sendMCPE(batch.encode(), true)
  }

  sendEncryptedBatch(batch) {
    const buf = batch.getBuffer()
    this.encrypt(buf)
  }

  sendMCPE(buffer, immediate) {
      try {
        this.connection?.sendReliable?.(buffer, immediate)
      } catch (e) {
        if (e?.message?.includes('Reliable channel is not open')) {
          if (typeof this.close === 'function') {
            this.close('Connection closed')
          } else {
            this.emit('close', 'Connection closed')
            this.status = 0
          }
        }
      } finally {
        this.batch?.flush()
      }
  }

  // These are callbacks called from encryption.js
  onEncryptedPacket = (buf) => {
    this.sendMCPE(this.batchHeader ? Buffer.concat([Buffer.from([this.batchHeader]), buf]) : buf)
  }

  onDecryptedPacket = (buf) => {
    const packets = Framer.getPackets(buf)
    for (let i = 0; i < packets.length; i++) this.readPacket(packets[i])
  }

  handle(buffer) { // handle encapsulated
    if (!this.batchHeader || buffer[0] === this.batchHeader) { // wrapper
        const packets = Framer.decode(this, buffer)
        for (let i = 0; i < packets.length; i++) this.readPacket(packets[i])
    } else {
      throw Error('Bad packet header ' + buffer[0])
    }
  }
}

module.exports = { ClientStatus, Connection }