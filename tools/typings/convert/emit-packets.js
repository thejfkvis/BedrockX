const { emitType } = require("./emit-type")
const { union, mergeFields } = require("../util/ts-types")

function emitPackets(packets, registry) {
  const lines = []

  lines.push("import type { PacketName } from \"./packet_names\"")
  lines.push("")
  lines.push("export interface PacketParams {")

  const seen = new Set()
  for (const p of packets) {
    if (seen.has(p.shortName)) continue
    seen.add(p.shortName)
    lines.push("  " + JSON.stringify(p.shortName) + ": " + render(p.irVariants || [[]], registry) + ";")
  }

  lines.push("}")
  lines.push("")
  lines.push("export type PacketOf<N extends PacketName> =")
  lines.push("  N extends keyof PacketParams ? PacketParams[N] : never")
  lines.push("")
  lines.push("export type AnyPacket =")
  lines.push("  { [N in keyof PacketParams]: { name: N; params: PacketParams[N] } }[keyof PacketParams]")

  return lines.join("\n")
}

function renderFields(fields, registry) {
  const merged = mergeFields(fields.map(f => ({ name: f.name, type: emitType(f.type, registry) })))
  
  return merged.map(f => f.name + ": " + f.type + ";")
}

function renderShape(fields, registry) {
  const body = renderFields(fields, registry)
  if (body.length === 0) return "{}"
  if (body.length === 1 && body[0].length <= 80) return "{ " + body[0] + " }"
  
  return "{\n" + body.map(l => "    " + l).join("\n") + "\n  }"
}

function render(variants, registry) {
  if (variants.length === 1) return renderShape(variants[0], registry)

  return union(variants.map(fs => renderShape(fs, registry)))
}

function emitPacketNames(packets) {
  const names = [...new Set(packets.map(p => JSON.stringify(p.shortName)))]

  const lines = []
  lines.push("export type PacketName =")
  lines.push(names.length ? "  | " + names.join("\n  | ") : "  never")

  return lines.join("\n")
}

module.exports = { emitPackets, emitPacketNames }