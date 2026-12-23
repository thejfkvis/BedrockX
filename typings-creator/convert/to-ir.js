const ir = require("../struc/ir")
const { primitives, natives } = require("../util/config")

function toIR(protocol, registry) {
  for (const name of registry.names()) {
    const raw = registry.get(name)
<<<<<<< HEAD
    if (raw === "native") continue
    if (name.startsWith("packet_")) continue;
    if (raw && raw.id !== undefined && raw.fields) continue
    registry.cacheIR(name, convert(raw, registry))
  }
=======
    
    if (raw === "native") continue
    if (name.startsWith("packet_")) continue;
    if (raw && raw.id !== undefined && raw.fields) continue
    registry.cacheIR(name, convert(raw, registry))
  }

>>>>>>> f19c51e (Modify typings)
  for (const p of protocol.packets) {
    p.irFields = p.fields.map(f => ({
      name: f.name,
      anon: !!f.anon,
      type: convert(f.type, registry)
    }))
  }
<<<<<<< HEAD
=======
  
>>>>>>> f19c51e (Modify typings)
  return registry
}

function convert(raw, registry) {
  if (typeof raw === "string") return fromString(raw, registry)
  if (Array.isArray(raw)) return fromTuple(raw, registry)
  if (raw && raw.kind) return raw
<<<<<<< HEAD
  return ir.voidNode()
}

function fromString(s, registry) {
  if (s === "void") return ir.voidNode()
  if (primitives[s]) return ir.primitive(s)
  if (natives[s]) return ir.native(s)
=======

  return ir.voidNode()
}

function fromString(s, registry) {
  if (s === "void") return ir.voidNode()
  if (primitives[s]) return ir.primitive(s)
  if (natives[s]) return ir.native(s)
    
>>>>>>> f19c51e (Modify typings)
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
    case "mapper": return ir.mapper(body.type, body.mappings)
    case "option": return ir.option(convert(body, registry))
    case "bitflags": return ir.bitflags(body.type, normFlags(body.flags), body.big)
    case "bitfield": return ir.bitfield(normBitfield(body))
    case "encapsulated": return ir.encapsulated(body.lengthType, convert(body.type, registry))
    default: throw new Error("unknown tag: " + tag)
  }
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function normFlags(f) {
  if (Array.isArray(f)) return f
  if (f && typeof f === "object") return Object.keys(f)
  throw new Error("bitflags: unsupported flags shape")
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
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
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  let def = null
  if (body.default !== undefined && body.default !== "void") {
    def = convert(body.default, registry)
  }
<<<<<<< HEAD
  return ir.switchNode(body.compareTo, cases, def)
}
function checkRefs(protocol, registry) {
  const packetNames = new Set(protocol.packets.map(p => p.fullName))
  const missing = new Set()
  const visit = node => {
    if (!node) return
=======

  return ir.switchNode(body.compareTo, cases, def)
}
function checkRefs(protocol, registry) {
  const packetNames = new Set(protocol.packets.map(p => p.fullName))
  const missing = new Set()
  const visit = node => {
    if (!node) return

>>>>>>> f19c51e (Modify typings)
    if (node.kind === "named") {
      if (packetNames.has(node.name)) return   // e emitPackets will define it
      const known = registry.getIR(node.name) || primitives[node.name] || natives[node.name]
      if (!known) missing.add(node.name)
      return
    }
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
    if (node.kind === "container") return node.fields.forEach(f => visit(f.type))
    if (node.kind === "array") return visit(node.element)
    if (node.kind === "option") return visit(node.inner)
    if (node.kind === "encapsulated") return visit(node.inner)
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
    if (node.kind === "switch") {
      Object.values(node.cases || {}).forEach(visit)
      if (node.default) visit(node.default)
      return
    }
<<<<<<< HEAD
    if (node.kind === "union") return node.parts.forEach(visit)
  }
=======

    if (node.kind === "union") return node.parts.forEach(visit)
  }

>>>>>>> f19c51e (Modify typings)
  for (const name of registry.names()) {
    const n = registry.getIR(name)
    if (n) visit(n)
  }
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  for (const p of protocol.packets) {
    if (p.irFields) p.irFields.forEach(f => visit(f.type))
    if (p.irVariants) p.irVariants.forEach(fs => fs.forEach(f => visit(f.type)))
  }
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  return missing
}

module.exports = { toIR, convert, checkRefs };