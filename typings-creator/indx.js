const fs = require("fs");
const path = require("path")
const { load } = require("./convert/load")
const { toIR, checkRefs } = require("./convert/to-ir")
const { normalize } = require("./convert/normalize")
const { emitType } = require("./convert/emit-type")
const { emitPackets, emitPacketNames } = require("./convert/emit-packets")
const { createRegistry } = require("./struc/registry")

//config
const paths = {
  input: "./src/protocol/protocol.json",
  out: "./types/packets.ts",
  namesOut: "./types/packet_names.ts"
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
const banner = "/* \nThis was Auto generated from protocol.json and the Generator isnt perfect!\nIf you find a Bug Please create an issue or a Pr to fix it\n*/"

//core
function main() {
  const input = paths.input
  const output = paths.out;;
  const namesOut = paths.namesOut

  const protocol = load(input)
  const registry = createRegistry(protocol.types)
  toIR(protocol, registry);
  normalize(protocol, registry)

  const typeDecls = [];
  for (const name of registry.names()) {
    const node = registry.getIR(name)
    if (!node) continue;
    typeDecls.push("export type " + registry.identFor(name) + " = " + emitType(node, registry) + ";")
  }
<<<<<<< HEAD
  
=======

>>>>>>> f19c51e (Modify typings)
  
  const missing = checkRefs(protocol, registry)
  if (missing.size > 0) {
    console.warn("Warning: Unreolved named types: ", [...missing].join(", "))
    for (const name of missing) { typeDecls.push("export type " + registry.identFor(name) + " = unknown;") }
  }

  const packetDecls = emitPackets(protocol.packets, registry)
<<<<<<< HEAD
  const header = [ banner, "export type UUID = string","export interface NBT { [k: string]: unknown }", "export interface MapInfo { [k: string]: unknown }"].join("\n")

  const text = [ header, typeDecls.join("\n"), packetDecls, "export type ServerBoundPacketName = keyof ServerBoundPacketParams\nexport type ClientBoundPacketName = keyof ClientBoundPacketParams"].filter(Boolean).join("\n\n") + "\n";
  try {
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.writeFileSync(output, text,"utf8");
  } catch(er) {
    console.error(`Fs Write error`, er)
  }
=======
  const header = [banner, "export type UUID = string", "export interface NBT { [k: string]: unknown }", "export interface MapInfo { [k: string]: unknown }"].join("\n")

  const text = [ header, typeDecls.join("\n"), packetDecls, "export type ServerBoundPacketName = keyof ServerBoundPacketParams\nexport type ClientBoundPacketName = keyof ClientBoundPacketParams"].filter(Boolean).join("\n\n") + "\n";
  try {
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.writeFileSync(output, text,"utf8");
  } catch(er) {
    console.error(`Fs Write error`, er)
  }

>>>>>>> f19c51e (Modify typings)
  console.log(`\nSuccessfully wrote Packet ${protocol.packets.length} typings to ${output}`);

  const namesText = banner + "\n\n" + emitPacketNames(protocol.packets) + "\n"
  try {
    fs.mkdirSync(path.dirname(namesOut), { recursive: true })
    fs.writeFileSync(namesOut, namesText, "utf8");
<<<<<<< HEAD
  } catch(er) {
=======
  } catch (er) {
>>>>>>> f19c51e (Modify typings)
    console.error(`Fs Write error`, er)
  }

  console.log(`Successfully wrote  ${protocol.packets.length} Packet names to ${namesOut}`);
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
main()