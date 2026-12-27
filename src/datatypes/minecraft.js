
const nbt = require('prismarine-nbt')
const UUID = require('uuid-1345')

const protoLE = nbt.protos.little
const protoLEV = nbt.protos.littleVarint

function readUUID(buffer, offset) {
  if (offset + 16 > buffer.length) { throw new Error('Reached end of buffer') }
  return {
    value: UUID.stringify(buffer.subarray(offset, 16 + offset)),
    size: 16
  }
}

function writeUUID(value, buffer, offset) {
  const buf = UUID.parse(value)
  buf.copy(buffer, offset)
  return offset + 16
}

// Little Endian + varints
function readNbt(buffer, offset) {
  return protoLEV.read(buffer, offset, 'nbt')
}

function writeNbt(value, buffer, offset) {
  return protoLEV.write(value, buffer, offset, 'nbt')
}

function sizeOfNbt(value) {
  return protoLEV.sizeOf(value, 'nbt')
}

// Little Endian
function readNbtLE(buffer, offset) {
  const r = protoLE.read(buffer, offset, 'nbt')
  // End size is 3 for some reason
  if (r.value.type === 'end') return { value: r.value, size: 1 }
  return r
}

function writeNbtLE(value, buffer, offset) {
  if (value.type === 'end') {
    buffer.writeInt8(0, offset)
    return offset + 1
  }
  return protoLE.write(value, buffer, offset, 'nbt')
}

function sizeOfNbtLE(value) {
  if (value.type === 'end') return 1
  return protoLE.sizeOf(value, 'nbt')
}

module.exports = {
  uuid: [readUUID, writeUUID, 16],
  nbt: [readNbt, writeNbt, sizeOfNbt],
  lnbt: [readNbtLE, writeNbtLE, sizeOfNbtLE],
}