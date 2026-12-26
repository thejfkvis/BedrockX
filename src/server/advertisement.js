const version = require("../protocol/version.json")

class NethernetServerAdvertisement {
  version = 7
  motd = 'Bedrock Protocol Server'
  protocol = version.protocolVersion
  gameVersion = version.gameVersion
  levelName = 'bedrock-protocol'
  playerCount = 0
  playersMax = 8
  gamemodeId = 0
  isEditorWorld = false
  hardcore = false
  unknown1 = 1
  unknown2 = 1
  worldId = require('crypto').randomBytes(8).toString('hex')
  transportLayer = 8

  constructor(obj) {
    Object.assign(this, obj)
  }
  set playersOnline(value) {
    this.playerCount = value
  }
  get playersOnline() {
    return this.playerCount
  }

  static fromBuffer(buffer) {
    const advertisement = new NethernetServerAdvertisement()
    let offset = 0
    const readString = () => {
      const length = buffer.readUInt8(offset++)
      const value = buffer.toString('utf8', offset, offset + length)
      offset += length
      return value
    }
    const readZigzag = () => {
      let value = 0
      let shift = 0
      let byte
      do {
        byte = buffer.readUInt8(offset++)
        value |= (byte & 0x7f) << shift
        shift += 7
      } while (byte & 0x80)
      return (value >>> 1) ^ -(value & 1)
    }

    // version
    advertisement.version = buffer.readUInt8(offset++)

    // motd
    advertisement.motd = readString()
    advertisement.protocol = readZigzag()
    advertisement.gameVersion = readString()

    // level name
    advertisement.levelName = readString()

    // player count
    advertisement.playerCount = readZigzag()

    // max count
    advertisement.playersMax = readZigzag()

    // gamemode
    advertisement.gamemodeId = readZigzag()

    // is editor
    advertisement.isEditorWorld = buffer.readUInt8(offset++) === 1

    // is hardcore
    advertisement.hardcore = buffer.readUInt8(offset++) === 1

    // unknown1 and unknown2
    advertisement.unknown1 = buffer.readUInt8(offset++)

    advertisement.unknown2 = buffer.readUInt8(offset++)
    advertisement.worldId = readString()
    advertisement.transportLayer = buffer.readUInt8(offset++)

    return advertisement
  }

  toBuffer() {
    const buffers = []
    const writeString = (value) => {
      const data = Buffer.from(String(value), 'utf8')
      buffers.push(Buffer.from([data.length]), data)
    }
    const writeZigzag = (value) => {
      let v = ((value << 1) ^ (value >> 31)) >>> 0
      const bytes = []
      while (v >= 0x80) {
        bytes.push((v & 0x7f) | 0x80)
        v >>>= 7
      }
      bytes.push(v)
      buffers.push(Buffer.from(bytes))
    }

    // version
    buffers.push(Buffer.from([this.version]))

    // motd
    writeString(this.motd)
    writeZigzag(this.protocol)
    writeString(this.gameVersion)

    // level name
    writeString(this.levelName)

    // player count
    writeZigzag(this.playerCount)

    // max count
    writeZigzag(this.playersMax)

    // gamemode
    writeZigzag(this.gamemodeId)

    // is editor
    // is hardcore
    // unknown1 and unknown2
    buffers.push(Buffer.from([this.isEditorWorld ? 1 : 0, this.hardcore ? 1 : 0, this.unknown1, this.unknown2]))
    writeString(this.worldId)
    buffers.push(Buffer.from([this.transportLayer]))

    return Buffer.concat(buffers)
  }
}

module.exports = { NethernetServerAdvertisement }
