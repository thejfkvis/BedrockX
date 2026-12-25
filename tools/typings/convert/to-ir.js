const ir = require("../struc/ir")
const { primitives, natives } = require("../util/config")

function toIR(protocol, registry) {
  for (const name of registry.names()) {
    const raw = registry.get(name)
    if (raw === "native") continue
    if (name.startsWith("packet_")) continue;
    if (raw && raw.id !== undefined && raw.fields) continue
    registry.cacheIR(name, convert(raw, registry))
  }

  for (const p of protocol.packets) {
    p.irFields = p.fields.map(f => ({
      name: f.name,
      anon: !!f.anon,
      type: convert(f.type, registry)
    }))
  }
  
  return registry
}

function convert(raw, registry) {
  if (typeof raw === "string") return fromString(raw, registry)
  if (Array.isArray(raw)) return fromTuple(raw, registry)
  if (raw && raw.kind) return raw
  
  return ir.voidNode()
}

function fromString(s) {
  if (s === "void") return ir.voidNode()
  if (primitives[s]) return ir.primitive(s)
  if (natives[s]) return ir.native(s)

  return ir.named(s)
}

function fromTuple(t, registry) {
  const tag = t[0]
  const body = t[1]
  switch (tag) {
    case "container": return ir.container(body.map(f => fromField(f, registry)))
    case "array": return ir.array(body.countType, convert(body.type, registry))
    case "pstring": return ir.pstring(body.countType, body.encoding)
    case "buffer": return ir.buffer(body.countType)
    case "switch": return fromSwitch(body, registry)
    case "stringEnum":
    case "mapper": 
    return ir.mapper(body.type, body.mappings)
    case "option": return ir.option(convert(body, registry))
    case "bitflags": return ir.bitflags(body.type, normFlags(body.flags), body.big)
    case "bitfield": return ir.bitfield(normBitfield(body))
    case "encapsulatedBounded":
    case "encapsulated": return ir.encapsulated(body.lengthType, convert(body.type, registry))
    default: throw new Error("unknown tag: " + tag)
  }
}

function normFlags(f) {
  if (Array.isArray(f)) return f
  if (f && typeof f === "object") return Object.keys(f)
  throw new Error("bitflags: unsupported flags shape")
}

function normBitfield(b) {
  if (Array.isArray(b)) return { type: "li32", fields: b }
  return b
}

function fromField(f, registry) {
  return { name: f.name, anon: !!f.anon, type: convert(f.type, registry) }
}

function fromSwitch(body, registry) {
  const cases = {}
  for (const [k, v] of Object.entries(body.fields || {})) {
    cases[k] = convert(v, registry)
  }
  
  let def = null
  if (body.default !== undefined && body.default !== "void") {
    def = convert(body.default, registry)
  }

  return ir.switchNode(body.compareTo, cases, def)
}

function checkRefs(protocol, registry) {
  const packetNames = new Set(protocol.packets.map(p => p.fullName))
  const missing = new Set()
  const visit = node => {
    if (!node) return
    
    if (node.kind === "named") {
      if (packetNames.has(node.name)) return   // e emitPackets will define it
      const known = registry.getIR(node.name) || primitives[node.name] || natives[node.name]
      if (!known) missing.add(node.name)
      return
    }
    
    if (node.kind === "container") return node.fields.forEach(f => visit(f.type))
    if (node.kind === "array") return visit(node.element)
    if (node.kind === "option") return visit(node.inner)
    if (node.kind === "encapsulated") return visit(node.inner)

    if (node.kind === "switch") {
      Object.values(node.cases || {}).forEach(visit)
      if (node.default) visit(node.default)
      return
    }

    if (node.kind === "union") return node.parts.forEach(visit)
  }

  for (const name of registry.names()) {
    const n = registry.getIR(name)
    if (n) visit(n)
  }

  for (const p of protocol.packets) {
    if (p.irFields) p.irFields.forEach(f => visit(f.type))
    if (p.irVariants) p.irVariants.forEach(fs => fs.forEach(f => visit(f.type)))
  }

  return missing
}

module.exports = { toIR, convert, checkRefs };