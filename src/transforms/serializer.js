const { ProtoDefCompiler } = require('protodef').Compiler
const { FullPacketParser, Serializer } = require('protodef')

const protocol = require("../protocol/protocol.json")
for (const [typeName, definition] of Object.entries(protocol.types)) {
  if (definition?.[0] !== "container" ||  !Array.isArray(definition[1])) continue;

  for (const field of definition[1]) {
    if (field.name ===  typeName && field.type === typeName) field.type = "restBuffer";
  }
}

const compiler = new ProtoDefCompiler()

compiler.addTypesToCompile(protocol.types)
compiler.addTypes(require('../datatypes/compiler-minecraft'))

const proto = compiler.compileProtoDefSync()

function createSerializer() {
  return new Serializer(proto, 'mcpe_packet')
}

function createDeserializer() {
  return new FullPacketParser(proto, 'mcpe_packet')
}

module.exports = { createDeserializer, createSerializer }