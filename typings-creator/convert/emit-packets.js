const { typeIdent } = require("../util/names")
const { emitType } = require("./emit-type")
const { union, mergeFields } = require("../util/ts-types")

function emitPackets(packets, registry) {
  const byDir = { toServer: [], toClient: [] }
  const lines = [];

  lines.push("import type { PacketName } from \"./packet_names\"")
  lines.push("")

  for (const p of packets) {
    const iface = "Packet" + typeIdent(p.shortName)
    const variants = p.irVariants || [[]]
    lines.push(render(iface, variants, registry))
    if (p.direction === "toServer" || p.direction === "both") byDir.toServer.push({ iface, short: p.shortName })
    if (p.direction === "toClient" || p.direction === "both") byDir.toClient.push({ iface, short: p.shortName })
  }

  lines.push("")
  lines.push("export interface ServerBoundPacketParams {")

  for (const p of byDir.toServer) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")

  lines.push("}")
  lines.push("")
  lines.push("export interface ClientBoundPacketParams {")

  for (const p of byDir.toClient) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")
    
  lines.push("}")
  lines.push("")
  lines.push("export type PacketOf<N extends PacketName> =")
  lines.push("  N extends keyof ServerBoundPacketParams ? ServerBoundPacketParams[N] :")
  lines.push("  N extends keyof ClientBoundPacketParams ? ClientBoundPacketParams[N] : never")
  lines.push("")
  lines.push("export type AnyPacket =")
  lines.push("  { [N in keyof ServerBoundPacketParams]: { name: N; params: ServerBoundPacketParams[N] } }[keyof ServerBoundPacketParams] |")
  lines.push("  { [N in keyof ClientBoundPacketParams]: { name: N; params: ClientBoundPacketParams[N] } }[keyof ClientBoundPacketParams]")

  return lines.join("\n");
}

function renderFields(fields, registry) {
  const merged = mergeFields(fields.map(f => ({ name: f.name, type: emitType(f.type, registry) })))
  return merged.map(f => "  " + f.name + ": " + f.type + ";")
}

function render(name, variants, registry) {
  if (variants.length === 1) {
    const body = renderFields(variants[0], registry)
    return "export interface " + name + " {\n" + body.join("\n") + "\n}"
  }

  const parts = variants.map(fs => {
    const body = renderFields(fs, registry)
    return "{\n" + body.join("\n") + "\n}"
  })
  
  return "export type " + name + " = " + union(parts) + ";"
}

function emitPacketNames(packets) {
  const names = packets.map(p => JSON.stringify(p.shortName))

  const lines = []
  lines.push("export type PacketName =")
  lines.push(names.length ? "  | " + names.join("\n  | ") : "  never")

  return lines.join("\n")
}

module.exports = { emitPackets, emitPacketNames }