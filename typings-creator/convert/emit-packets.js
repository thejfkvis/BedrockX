const { typeIdent } = require("../util/names")
const { emitType } = require("./emit-type")
const { union } = require("../util/ts-types")

function emitPackets(packets, registry) {
  const byDir = { toServer: [], toClient: [] }
  const lines = [];

  lines.push("import type { PacketName } from \"./packet_names\"")
  lines.push("")
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  for (const p of packets) {
    const iface = "Packet" + typeIdent(p.shortName)
    const variants = p.irVariants || [[]]
    lines.push(render(iface, variants, registry))
    byDir[p.direction].push({ iface, short: p.shortName })
  }
<<<<<<< HEAD
  lines.push("")
  lines.push("export interface ServerBoundPacketParams {")
  for (const p of byDir.toServer) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")
  lines.push("}")
  lines.push("")
  lines.push("export interface ClientBoundPacketParams {")
  for (const p of byDir.toClient) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")
=======

  lines.push("")
  lines.push("export interface ServerBoundPacketParams {")

  for (const p of byDir.toServer) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")
    
  lines.push("}")
  lines.push("")
  lines.push("export interface ClientBoundPacketParams {")

  for (const p of byDir.toClient) lines.push("  " + JSON.stringify(p.short) + ": " + p.iface + ";")
    
>>>>>>> f19c51e (Modify typings)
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

function render(name, variants, registry) {
  if (variants.length === 1) {
    const body = variants[0].map(f => "  " + f.name + ": " + emitType(f.type, registry) + ";")
    return "export interface " + name + " {\n" + body.join("\n") + "\n}"
  }
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  const parts = variants.map(fs => {
    const body = fs.map(f => "  " + f.name + ": " + emitType(f.type, registry) + ";")
    return "{\n" + body.join("\n") + "\n}"
  })
<<<<<<< HEAD
  return "export type " + name + " = " + union(parts) + ";"
}
function emitPacketNames(packets) {
  const server = packets.filter(p => p.direction === "toServer").map(p => JSON.stringify(p.shortName))
  const client = packets.filter(p => p.direction === "toClient").map(p => JSON.stringify(p.shortName))
=======

  return "export type " + name + " = " + union(parts) + ";"
}

function emitPacketNames(packets) {
  const server = packets.filter(p => p.direction === "toServer").map(p => JSON.stringify(p.shortName))
  const client = packets.filter(p => p.direction === "toClient").map(p => JSON.stringify(p.shortName))

>>>>>>> f19c51e (Modify typings)
  const lines = []
  lines.push("export type ServerBoundPacketName =")
  lines.push(server.length ? "  | " + server.join("\n  | ") : "  never")
  lines.push("")
  lines.push("export type ClientBoundPacketName =")
  lines.push(client.length ? "  | " + client.join("\n  | ") : "  never")
  lines.push("")
  lines.push("export type PacketName = ServerBoundPacketName | ClientBoundPacketName")
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  return lines.join("\n")
}

module.exports = { emitPackets, emitPacketNames }