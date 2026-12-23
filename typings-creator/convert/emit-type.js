const { primitives, natives } = require("../util/config")
const { union, arrayOf, optional, objectOf } = require("../util/ts-types")

function emitType(node, registry) {
  switch (node.kind) {
    case "primitive": return primitives[node.name] || "number"
    case "native": return natives[node.name] || "unknown"
    case "void": return "undefined"
    case "named": return registry.identFor(node.name)
    case "array": return arrayOf(emitType(node.element, registry))
    case "pstring": return "string"
    case "buffer": return "Uint8Array"
    case "option": return optional(emitType(node.inner, registry))
    case "mapper": return union(Object.values(node.mappings).map(v => JSON.stringify(v)))
    case "switch": return emitSwitch(node, registry)
    case "bitflags": return emitBitflags(node)
    case "bitfield": return emitBitfield(node)
    case "encapsulated": return emitType(node.inner, registry)
    case "container": return emitContainer(node, registry)
    case "union": return union(node.parts.map(p => emitType(p, registry)))
    case "literal": return typeof node.value === "string" ? JSON.stringify(node.value) : String(node.value)
    default: throw new Error("Emit-Type: unknown Kind: " + node.kind)
  }
}

function emitSwitch(node, registry) {
  const parts = Object.values(node.cases).map(c => emitType(c, registry))
  if (node.default) parts.push(emitType(node.default, registry))
  return union(parts)
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function emitContainer(node, registry) {
  const fields = node.fields.map(f => ({ name: f.name, type: emitType(f.type, registry) }))
  return objectOf(fields)
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function emitBitflags(node) {
  const fields = node.flags.map(f => ({ name: f, type: "boolean" }))
  return objectOf(fields)
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function emitBitfield(node) {
  const b = node.body
  const fields = (b.fields || []).map(f => ({name: f.name, type: "number" }))
  return objectOf(fields)
}

module.exports = { emitType };