const primitiveMap = {
  bool: "bool",
  int8: "i8", uint8: "u8",
  i8: "i8", u8: "u8",
  int16: "li16", uint16: "lu16",
  int32: "li32", uint32: "lu32",
  int64: "li64", uint64: "lu64",
  float: "lf32", double: "lf64",
  Int8Be: "i8", Uint8Be: "u8",
  Int16Be: "i16", Uint16Be: "u16",
  Int32Be: "i32", Uint32Be: "u32",
  Int64Be: "i64", Uint64Be: "u64",
  FloatBe: "f32", DoubleBe: "f64",
  int8_be: "i8", uint8_be: "u8",
  int16_be: "i16", uint16_be: "u16",
  int32_be: "i32", uint32_be: "u32",
  int64_be: "i64", uint64_be: "u64",
  float_be: "f32", double_be: "f64",
  varint: "varint",
  varint32: "zigzag32", uvarint32: "varint",
  varint64: "zigzag64", uvarint64: "varint64",
  string: "string", uuid: "uuid",
  nbt: "nbt", CompoundTag: "nbt",
  ByteArray: "ByteArray", bytes: "ByteArray"
}

const nativeTypes = [
  "varint64", "zigzag32", "zigzag64", "beargb", "uuid", "byterot",
  "bitflags", "restBuffer", "encapsulated", "nbt", "lnbt", "nbtLoop",
  "enum_size_based_on_values_len", "MapInfo",
]

//overwrites
const packetFieldOverrides = {
  connectionrequest: ["encapsulated",
    {
      lengthType: "varint",
      type: [
        "container",
        [
          { name: "Identity", type: ["buffer", { countType: "lu32" }] },
          { name: "Client", type: ["buffer", { countType: "lu32" }] },
        ],
      ],
    },
  ]
}

function normName(name) {
  return String(name).replace(/::/g, " ").split(/[^a-zA-Z0-9]+/).filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join("")
}

function packetName(name) {
  return normName(name.endsWith("Packet") ? name.slice(0, -6) : name)
}

function getType(type, ctx) {
  switch (typeof type) {
    case "string":
      const primitive = primitiveMap[type]
      if (primitive) return primitive;

      const bitsetMatch = /^brstd::bitset<(\d+)>$/.exec(type)
      if (bitsetMatch) {
        const bits = Number(bitsetMatch[1])
        return ["array", { count: Math.ceil(bits / 8), type: "u8" }]
      }

      if (ctx.typeMap[type]) return ctx.typeMap[type];

      const normalized = normName(type)
      if (ctx.typeNormMap[normalized]) return ctx.typeNormMap[normalized];

      if (type.endsWith("PacketPayload")) {
        const base = type.slice(0, -7)

        const packet = ctx.mapPackets[base] || ctx.mapPackets[normName(base)]
        if (packet) return ["container", convertFields(packet.fields || [], ctx)];
      }

      if (ctx.enumMap[type] || ctx.enumNormMap[normalized]) return "varint";

      console.warn("\nUnresoved type: ", type)

      return "void";
    case "object":
      if (type.switch) {
        const discriminator = getType(type.switch, ctx)
        const fields = {};
        const cases = type.cases || [];

        cases.forEach((caseType, index) => {
          fields[String(index)] = caseType === null ? "void" : getType(caseType, ctx)
        })

        return ["container", [
          { name: "_variant", type: discriminator },
          { name: "value", type: ["switch", { compareTo: "_variant", fields }] },
        ]]
      }

      if (type.map) {
        const inner = type.map
        const keyType = getType(inner.key, ctx)
        const valueType = getType(inner.value, ctx)
        const countType = inner.countType ? getType(inner.countType, ctx) : "varint";

        return ["array", {
          countType, type: ["container", [
            { name: "key", type: keyType },
            { name: "value", type: valueType },
          ]],
        }]
      }

      if (type.key !== undefined && type.value !== undefined) {
        const countType = type.countType ? getType(type.countType, ctx) : "varint"
        const keyType = getType(type.key, ctx)
        const valueType = getType(type.value, ctx)

        return ["array", {
          countType, type: ["container", [
            { name: "key", type: keyType },
            { name: "value", type: valueType },
          ]],
        }]
      }

      if (type.container) return ["container", convertFields(type.fields || [], ctx)];

      if (type.type !== undefined && type.repeat !== undefined) {
        const elementType = getType(type.type, ctx)

        if (typeof type.repeat === "number") {
          return ["array", { count: type.repeat, type: elementType }]
        }

        const countType = primitiveMap[type.repeat] || getType(type.repeat, ctx)

        return ["array", { countType, type: elementType }]
      }

      if (type.type !== undefined) return getType(type.type, ctx)

      console.warn("unhandled type object:", JSON.stringify(type).slice(0, 200))
      return "void"
    case "undefined":
      return "void"
  }

  return normName(type)
}

function convertField(field, ctx) {
  const name = normName(field.name)
  const fieldKey = String(field.name).toLowerCase()

  const override = packetFieldOverrides[fieldKey]
  if (override) {
    console.log("override fired:", field.name, "->", override[0])
    return { name, type: override }
  }

  let resolved = getType(field.type, ctx)

  if (field.enum) {
    const enumName = normName(field.enum)
    const definition = ctx.enumDefinitions[enumName]
    if (!definition?.values) throw new Error(`Enum definition not found for ${field.enum}`)

    resolved = ["mapper", {
      type: resolved,
      mappings: Object.fromEntries(definition.values.map(value => [String(value.value), value.name])),
    }]
  }

  if (field.repeat !== undefined) {
    switch (typeof field.repeat) {
      case "number":
        resolved = ["array", { count: field.repeat, type: resolved }]
        break;
      case "string":
        const countType = primitiveMap[field.repeat] || getType(field.repeat, ctx)

        resolved = ["array", { countType, type: resolved }]
        break;
      case "object":
        if (field.repeat === null) break;

        const spec = {}

        if (field.repeat.count !== undefined) spec.count = field.repeat.count

        if (field.repeat.countType !== undefined) {
          spec.countType = primitiveMap[field.repeat.countType] || getType(field.repeat.countType, ctx)
        }

        resolved = ["array", { ...spec, type: resolved }]
        break;
    }
  }

  if (field.count !== undefined) {
    switch (typeof field.count) {
      case "number":
        resolved = ["array", { count: field.count, type: resolved }]
        break;
      case "string":
        const countType = primitiveMap[field.count] || getType(field.count, ctx)
        resolved = ["array", { countType, type: resolved }]
        break
    }
  }

  if (field.optional) resolved = ["option", resolved];

  return { name, type: resolved };
}

function convertFields(fields, ctx) {
  return fields.map(field => convertField(field, ctx));
}

function convert(docs) {
  const typeMap = {};
  const typeNormMap = {};
  const enumMap = {};
  const enumNormMap = {};
  const enumDefinitions = {};
  const mapPackets = {};

  for (const name of Object.keys(docs.types)) {
    const norm = normName(name)
    typeMap[name] = norm
    typeNormMap[norm] = norm;
  }

  for (const name of Object.keys(docs.enums)) {
    const norm = normName(name)
    enumMap[name] = norm
    enumNormMap[norm] = norm;
    enumDefinitions[norm] = docs.enums[name]
  }

  for (const [name, definition] of Object.entries(docs.packets)) {
    mapPackets[name] = definition
    mapPackets[normName(name)] = definition;
  }

  const ctx = { typeMap, typeNormMap, enumMap, enumNormMap, enumDefinitions, mapPackets, packetName: undefined }

  const types = {
    string: ["pstring", { countType: "varint" }],
    ByteArray: ["buffer", { countType: "varint" }],
  }

  for (const name of nativeTypes) {
    types[name] = "native"
  }

  for (const name of Object.keys(docs.types)) {
    const key = typeMap[name];
    const definition = docs.types[name];

    if (Array.isArray(definition.fields)) {
      const fields = convertFields(definition.fields, ctx)

      if (fields.length === 1 && fields[0].name === key) {
        types[key] = fields[0].type;
      } else {
        for (const field of fields) {
          if (field.name === key && field.type === key) field.type = "restBuffer"
        }
        
        types[key] = ["container", fields]
      }
    } else if (Array.isArray(definition.bits)) {
      types[key] = ["bitflags", { type: "varint64", big: true, flags: definition.bits }]
    } else if (typeof definition.type === "string") {
      types[key] = getType(definition.type, ctx)
    } else if (definition.type && typeof definition.type === "object") {
      types[key] = getType(definition.type, ctx)
    } else {
      console.warn("unhandled type definition:", name, JSON.stringify(definition).slice(0, 200))
      types[key] = "void"
    }

    //console.log(`Build ${name}`)
  }

  const mappings = {};
  const switchField = {};

  for (const [name, definition] of Object.entries(docs.packets)) {
    const packetType = packetName(name)
    ctx.packetName = packetType
    types[packetType] = ["container", convertFields(definition.fields || [], ctx)]
    mappings[definition.id] = packetType
    switchField[packetType] = packetType
  }

  ctx.packetName = undefined;
  types.mcpe_packet = ["container", [
    { name: "name", type: ["mapper", { type: "varint", mappings }] },
    { name: "params", type: ["switch", { compareTo: "name", fields: switchField }] },
  ]]

  return { types };
}

module.exports = { convert }