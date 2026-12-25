/* eslint-disable */
const UUID = require('uuid-1345')
const minecraft = require('./minecraft')
const [Read, Write, SizeOf] = [{}, {}, {}]

/**
 * UUIDs
 */
Read.uuid = ['native', (buffer, offset) => {
  return {
    value: UUID.stringify(buffer.subarray(offset, 16 + offset)),
    size: 16
  }
}]
Write.uuid = ['native', (value, buffer, offset) => {
  const buf = UUID.parse(value)
  buf.copy(buffer, offset)
  return offset + 16
}]
SizeOf.uuid = ['native', 16]

/**
 * Rest of buffer
 */
Read.restBuffer = ['native', (buffer, offset) => {
  return {
    value: buffer.subarray(offset),
    size: buffer.length - offset
  }
}]
Write.restBuffer = ['native', (value, buffer, offset) => {
  value.copy(buffer, offset)
  return offset + value.length
}]
SizeOf.restBuffer = ['native', (value) => {
  return value.length
}]

/**
 * Encapsulated data with length prefix
 */
Read.encapsulated = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
  const payloadSize = ${compiler.callType(lengthType, 'offset')}
  if (payloadSize.value === 0) {
    return { value: undefined, size: payloadSize.size }
  }
  const { value, size } = ctx.${type}(buffer, offset + payloadSize.size)
  return { value, size: size + payloadSize.size }
`.trim())
}]
Write.encapsulated = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
  if (value === undefined) {
    return (ctx.${lengthType})(0, buffer, offset)
  }
  const buf = Buffer.allocUnsafe(buffer.length - offset)
  const payloadSize = (ctx.${type})(value, buf, 0)
  let size = (ctx.${lengthType})(payloadSize, buffer, offset)
  size += buf.copy(buffer, size, 0, payloadSize)
  return size
`.trim())
}]
SizeOf.encapsulated = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
    if (value === undefined) {
      return (ctx.${lengthType})(0)
    }
    const payloadSize = (ctx.${type})(value)
    return (ctx.${lengthType})(payloadSize) + payloadSize
`.trim())
}]

// For Shield
Read.encapsulatedBounded = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
  const payloadSize = ${compiler.callType(lengthType, 'offset')}
  if (payloadSize.value === 0) {
    return { value: undefined, size: payloadSize.size }
  }
  const dataOffset = offset + payloadSize.size
  const dataEnd = dataOffset + payloadSize.value
  if (dataEnd > buffer.length) {
    throw new PartialReadError('Encapsulated data exceeds buffer bounds')
  }
  const inner = ctx.${type}(buffer.subarray(dataOffset, dataEnd), 0)
  const value = inner.value
  if (payloadSize.value - inner.size === 8 && value && typeof value === 'object' && value.BlockingTick === undefined) {
    value.BlockingTick = ctx.li64(buffer, dataOffset + inner.size).value
  }
  return { value, size: payloadSize.size + payloadSize.value }
`.trim())
}]
Write.encapsulatedBounded = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
  if (value === undefined) {
    return (ctx.${lengthType})(0, buffer, offset)
  }
  const buf = Buffer.allocUnsafe(buffer.length - offset)
  let payloadSize = (ctx.${type})(value, buf, 0)
  if (value && typeof value === 'object' && value.BlockingTick !== undefined) {
    payloadSize = (ctx.li64)(value.BlockingTick, buf, payloadSize)
  }
  let size = (ctx.${lengthType})(payloadSize, buffer, offset)
  size += buf.copy(buffer, size, 0, payloadSize)
  return size
`.trim())
}]
SizeOf.encapsulatedBounded = ['parametrizable', (compiler, { lengthType, type }) => {
  return compiler.wrapCode(`
    if (value === undefined) {
      return (ctx.${lengthType})(0)
    }
    let payloadSize = (ctx.${type})(value)
    if (value && typeof value === 'object' && value.BlockingTick !== undefined) {
      payloadSize += 8
    }
    return (ctx.${lengthType})(payloadSize) + payloadSize
`.trim())
}]

/**
 * Big-endian packed ARGB color (gophertunnel's io.BEARGB).
 * Wire layout is a big-endian int32 built as A | R<<8 | G<<16 | B<<24,
 * which serializes as bytes [B, G, R, A]. Exposed as { r, g, b, a }.
 */
Read.beargb = ['native', (buffer, offset) => {
  const b = buffer.readUInt8(offset)
  const g = buffer.readUInt8(offset + 1)
  const r = buffer.readUInt8(offset + 2)
  const a = buffer.readUInt8(offset + 3)
  return { value: { r, g, b, a }, size: 4 }
}]
Write.beargb = ['native', (value, buffer, offset) => {
  buffer.writeUInt8(value.b & 0xFF, offset)
  buffer.writeUInt8(value.g & 0xFF, offset + 1)
  buffer.writeUInt8(value.r & 0xFF, offset + 2)
  buffer.writeUInt8(value.a & 0xFF, offset + 3)
  return offset + 4
}]
SizeOf.beargb = ['native', 4]

/**
 * Read NBT until end of buffer or \0
 */
Read.nbtLoop = ['context', (buffer, offset) => {
  const values = []
  while (buffer[offset] != 0) {
    const n = ctx.nbt(buffer, offset)
    values.push(n.value)
    offset += n.size
  }
  return { value: values, size: buffer.length - offset }
}]
Write.nbtLoop = ['context', (value, buffer, offset) => {
  for (const val of value) {
    offset = ctx.nbt(val, buffer, offset)
  }
  buffer.writeUint8(0, offset)
  return offset + 1
}]
SizeOf.nbtLoop = ['context', (value, buffer, offset) => {
  let size = 1
  for (const val of value) {
    size += ctx.nbt(val, buffer, offset)
  }
  return size
}]

/**
 * Read rotation float encoded as a byte
 */
Read.byterot = ['context', (buffer, offset) => {
  const val = buffer.readUint8(offset)
  return { value: (val * (360 / 256)), size: 1 }
}]
Write.byterot = ['context', (value, buffer, offset) => {
  const val = (value / (360 / 256))
  buffer.writeUint8(val, offset)
  return offset + 1
}]
SizeOf.byterot = ['context', (value, buffer, offset) => {
  return 1
}]

/**
 * String enum mapper.
 * Mappings use numeric enum values as keys and enum names as values.
 * On the wire, the string is the lowercase enum name.
 */
function stringEnumByWire (mappings) {
  const byWire = {}
  for (const key of Object.keys(mappings)) {
    const name = String(mappings[key])
    byWire[name.toLowerCase()] = name
  }
  return byWire
}

Read.stringEnum = ['parametrizable', (compiler, { type = 'string', mappings }) => {
  const byWire = JSON.stringify(stringEnumByWire(mappings))
  return compiler.wrapCode(`
const { value, size } = ${compiler.callType(type)}
const mapped = ${byWire}[value.toLowerCase()]
return { value: mapped !== undefined ? mapped : value, size }
`.trim())
}]
Write.stringEnum = ['parametrizable', (compiler, { type = 'string', mappings }) => {
  const keys = JSON.stringify(mappings)
  return compiler.wrapCode(`
const key = Object.prototype.hasOwnProperty.call(${keys}, String(value)) ? ${keys}[String(value)] : value
const label = String(key).toLowerCase()
return ${compiler.callType('label', type)}
`.trim())
}]
SizeOf.stringEnum = ['parametrizable', (compiler, { type = 'string', mappings }) => {
  const keys = JSON.stringify(mappings)
  return compiler.wrapCode(`
const key = Object.prototype.hasOwnProperty.call(${keys}, String(value)) ? ${keys}[String(value)] : value
const label = String(key).toLowerCase()
return ${compiler.callType('label', type)}
`.trim())
}]

/**
 * NBT
 */
Read.nbt = ['native', minecraft.nbt[0]]
Write.nbt = ['native', minecraft.nbt[1]]
SizeOf.nbt = ['native', minecraft.nbt[2]]

Read.lnbt = ['native', minecraft.lnbt[0]]
Write.lnbt = ['native', minecraft.lnbt[1]]
SizeOf.lnbt = ['native', minecraft.lnbt[2]]

/**
 * Command Packet
 * - used for determining the size of the following enum
 */
Read.enum_size_based_on_values_len = ['parametrizable', (compiler) => {
  return compiler.wrapCode(js(() => {
    if (values_len <= 0xff) return { value: 'byte', size: 0 }
    if (values_len <= 0xffff) return { value: 'short', size: 0 }
    if (values_len <= 0xffffff) return { value: 'int', size: 0 }
  }))
}]
Write.enum_size_based_on_values_len = ['parametrizable', (compiler) => {
  return str(() => {
    if (value.values_len <= 0xff) _enum_type = 'byte'
    else if (value.values_len <= 0xffff) _enum_type = 'short'
    else if (value.values_len <= 0xffffff) _enum_type = 'int'
    return offset
  })
}]
SizeOf.enum_size_based_on_values_len = ['parametrizable', (compiler) => {
  return str(() => {
    if (value.values_len <= 0xff) _enum_type = 'byte'
    else if (value.values_len <= 0xffff) _enum_type = 'short'
    else if (value.values_len <= 0xffffff) _enum_type = 'int'
    return 0
  })
}]

function js(fn) {
  return fn.toString().split('\n').slice(1, -1).join('\n').trim()
}

function str(fn) {
  return fn.toString() + ')();(()=>{}'
}

module.exports = { Read, Write, SizeOf }