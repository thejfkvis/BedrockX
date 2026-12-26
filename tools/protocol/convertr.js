const { prune } = require("./prune")
const { unwrap } = require("./simplify")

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
  "bitflags", "restBuffer", "encapsulated", "encapsulatedBounded", "nbt", "lnbt", "nbtLoop",
  "enum_size_based_on_values_len", "MapInfo", "stringEnum"
]

const packetFieldOverrides = {
  connectionrequest: ["encapsulated", {
    lengthType: "varint",
    type: "ConnectionRequest"
  }],
  userdatabuffer: [
    "encapsulatedBounded",
    {
      lengthType: "varint",
      type: "UserData"
    }
  ]
}

const extraTypes = {
  ConnectionRequest: ["container", [
    { name: "Identity", type: ["buffer", { countType: "lu32" }] },
    { name: "Client", type: ["buffer", { countType: "lu32" }] }
  ]],
  UserData: [
    "container",
    [
      {
        name: "HasData",
        type: [
          "mapper",
          {
            type: "lu16",
            mappings: {
              0: "false",
              65535: "true"
            }
          }
        ]
      },
      {
        name: "Data",
        type: [
          "switch",
          {
            compareTo: "HasData",
            fields: {
              true: [
                "container",
                [
                  {
                    name: "Version",
                    type: "u8"
                  },
                  {
                    name: "NBT",
                    type: "lnbt"
                  }
                ]
              ]
            },
            default: "void"
          }
        ]
      },
      {
        name: "CanPlace",
        type: [
          "array",
          {
            countType: "li32",
            type: "ShortString"
          }
        ]
      },
      {
        name: "CanDestroy",
        type: [
          "array",
          {
            countType: "li32",
            type: "ShortString"
          }
        ]
      },
      {
        name: "BlockingTick",
        type: ["option", "li64"]
      }
    ]
  ]
}

const typeOverrides = {
  MceUUID: "uuid",
  MceColor: "li32"
}

function normName(name) {
  return String(name).replace(/::/g, " ").split(/[^a-zA-Z0-9]+/).filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join("")
}

function packetName(name) {
  return normName(name.endsWith("Packet") ? name.slice(0, -6) : name)
}

function variantLabel(typeName) {
  if (typeName === null || typeName === undefined) return "None"
  if (typeof typeName !== "string") return "Variant"

  const segment = typeName.includes("::") ? typeName.slice(typeName.lastIndexOf("::") + 2) : typeName
  return normName(segment) || "None"
}

function uniqueLabels(cases) {
  const used = new Set()

  return cases.map((caseType, index) => {
    let label = variantLabel(caseType)

    if (used.has(label)) {
      const full = normName(caseType) || label
      label = used.has(full) ? `${full}${index}` : full
    }

    used.add(label)
    return label
  })
}

function isSwitchType(type) {
  return Boolean(type && typeof type === "object" && type.switch)
}

function collectCaseFieldNames(caseType, ctx, target) {
  if (typeof caseType !== "string") return

  const definition = ctx.typeDocs[caseType]
  if (!definition || !Array.isArray(definition.fields)) return

  for (const field of definition.fields) target.add(normName(field.name))
}

function pickDiscriminatorName(preferred, cases, ctx, taken) {
  const blocked = new Set(taken)
  for (const caseType of cases) collectCaseFieldNames(caseType, ctx, blocked)

  let name = preferred
  if (blocked.has(name)) name = `${preferred}Type`
  let suffix = 2
  while (blocked.has(name)) name = `${preferred}Type${suffix++}`

  taken.add(name)
  return name
}

function resolveCaseType(caseType, ctx, taken) {
  if (caseType === null || caseType === undefined) return "void"

  if (typeof caseType === "string") {
    const definition = ctx.typeDocs[caseType]
    if (definition && Array.isArray(definition.fields) && definition.fields.length === 0) return "void"
  }

  return getType(caseType, ctx, taken)
}

function buildSwitchFields(type, ctx, preferredName, taken) {
  const discriminatorType = getType(type.switch, ctx, taken)
  const cases = type.cases || []
  const labels = uniqueLabels(cases)
  const discriminatorName = pickDiscriminatorName(preferredName, cases, ctx, taken)

  const mappings = {}
  const fields = {}

  cases.forEach((caseType, index) => {
    mappings[String(index)] = labels[index]
    fields[labels[index]] = resolveCaseType(caseType, ctx, taken)
  })

  return [
    { name: discriminatorName, type: ["mapper", { type: discriminatorType, mappings }] },
    { anon: true, type: ["switch", { compareTo: discriminatorName, fields }] }
  ]
}

function getType(type, ctx, taken = new Set()) {
  switch (typeof type) {
    case "string": {
      const primitive = primitiveMap[type]
      if (primitive) return primitive

      const bitsetMatch = /^brstd::bitset<(\d+)>$/.exec(type)
      if (bitsetMatch) {
        const bits = Number(bitsetMatch[1])
        return ["array", { count: Math.ceil(bits / 8), type: "u8" }]
      }

      if (ctx.typeMap[type]) return ctx.typeMap[type]

      const normalized = normName(type)
      if (ctx.typeNormMap[normalized]) return ctx.typeNormMap[normalized]

      if (type.endsWith("PacketPayload")) {
        const base = type.slice(0, -7)

        const packet = ctx.mapPackets[base] || ctx.mapPackets[normName(base)]
        if (packet) return ["container", convertFields(packet.fields || [], ctx)]
      }

      if (ctx.enumMap[type] || ctx.enumNormMap[normalized]) return "varint"

      console.warn("\nUnresolved type: ", type)
      return "void"
    }
    case "object": {
      if (type.switch) {
        const preferred = ctx.hintName ? `${ctx.hintName}Type` : "VariantType"
        return ["container", buildSwitchFields(type, ctx, preferred, taken)]
      }

      if (type.key !== undefined && type.value !== undefined) {
        const countType = type.countType ? getType(type.countType, ctx, taken) : "varint"
        const keyType = getType(type.key, ctx, taken)
        const valueType = getType(type.value, ctx, taken)

        return ["array", {
          countType, type: ["container", [
            { name: "key", type: keyType },
            { name: "value", type: valueType }
          ]]
        }]
      }

      if (type.type !== undefined && type.repeat !== undefined) {
        const elementType = getType(type.type, ctx, taken)

        if (typeof type.repeat === "number") return ["array", { count: type.repeat, type: elementType }]

        const countType = primitiveMap[type.repeat] || getType(type.repeat, ctx, taken)

        return ["array", { countType, type: elementType }]
      }

      if (type.type !== undefined) return getType(type.type, ctx, taken)

      console.warn("unhandled type object:", JSON.stringify(type).slice(0, 200))
      return "void"
    }
    case "undefined":
      return "void"
    default:
      console.warn("Unsupported type value:", type)
      return "void"
  }
}

function applyRepeat(resolved, field, ctx, taken) {
  if (field.repeat === undefined) return resolved
  if (typeof field.repeat === "number") return ["array", { count: field.repeat, type: resolved }]

  const countType = primitiveMap[field.repeat] || getType(field.repeat, ctx, taken)

  return ["array", { countType, type: resolved }]
}

function buildEnumMappings(field, definition) {
  if (!definition.values?.length) throw new Error(`Enum has no values: ${field.enum}`)

  return Object.fromEntries(definition.values.map(value => [String(value.value), value.name]))
}

function getEnumType(enumName, wireType, mappings, ctx) {
  const cacheKey = `${enumName}|${JSON.stringify(wireType)}|${JSON.stringify(mappings)}`
  if (ctx.enumTypeCache[cacheKey]) return ctx.enumTypeCache[cacheKey]

  const base = `${enumName}${wireType === "string" ? "StringEnum" : "Enum"}`
  let name = base
  let suffix = 2
  while (ctx.usedTypeNames.has(name)) name = `${base}${suffix++}`

  ctx.usedTypeNames.add(name)
  ctx.enumTypeCache[cacheKey] = name
  ctx.types[name] = wireType === "string" ? ["stringEnum", { type: wireType, mappings }] : ["mapper", { type: wireType, mappings }]

  return name
}

function findFieldOverride(name) {
  const lower = name.toLowerCase()

  let match = packetFieldOverrides[lower]
  if (match) return match

  let matchedKey = ""
  for (const key of Object.keys(packetFieldOverrides)) {
    if (key.length > matchedKey.length && lower.includes(key)) matchedKey = key
  }

  return matchedKey ? packetFieldOverrides[matchedKey] : undefined
}

function convertField(field, ctx, taken) {
  const name = normName(field.name)
  const override = findFieldOverride(name)

  if (override) return [{ name, type: override }]

  if (isSwitchType(field.type)) {
    if (field.repeat === undefined && !field.optional) return buildSwitchFields(field.type, ctx, name, taken)

    const elementTaken = new Set()
    let resolved = ["container", buildSwitchFields(field.type, ctx, `${name}Type`, elementTaken)]

    resolved = applyRepeat(resolved, field, ctx, taken)
    if (field.optional) resolved = ["option", resolved]

    return [{ name, type: resolved }]
  }

  let resolved = getType(field.type, ctx, taken)

  if (field.enum) {
    const enumName = normName(field.enum)

    const definition = ctx.enumDefinitions[enumName]
    if (!definition?.values) throw new Error(`Enum definition not found for ${field.enum}`)

    resolved = getEnumType(enumName, resolved, buildEnumMappings(field, definition), ctx)
  }

  resolved = applyRepeat(resolved, field, ctx, taken)
  if (field.optional) resolved = ["option", resolved]

  return [{ name, type: resolved }]
}

function convertFields(fields, ctx) {
  const taken = new Set()
  const result = []

  for (const field of fields) {
    for (const entry of convertField(field, ctx, taken)) {
      if (entry.name) taken.add(entry.name)

      result.push(entry)
    }
  }

  return result
}

function convert(docs) {
  const sourceTypes = docs.types || {}
  const sourceEnums = docs.enums || {}
  const sourcePackets = docs.packets || {}

  const typeMap = {}
  const typeNormMap = {}
  const enumMap = {}
  const enumNormMap = {}
  const enumDefinitions = {}
  const mapPackets = {}

  const packetKeys = new Set(Object.keys(sourcePackets).map(name => packetName(name)))
  const usedTypeNames = new Set([
    "string",
    "ByteArray",
    ...Object.keys(extraTypes),
    ...nativeTypes,
    ...packetKeys
  ])

  for (const name of Object.keys(sourceTypes)) {
    const norm = normName(name)
    let key = norm

    if (packetKeys.has(key) || usedTypeNames.has(key)) {
      const base = `${key}Data`
      key = base
      let suffix = 2
      while (usedTypeNames.has(key)) key = `${base}${suffix++}`
    }

    usedTypeNames.add(key)
    typeMap[name] = key
    typeNormMap[norm] = key
  }

  for (const name of Object.keys(sourceEnums)) {
    const norm = normName(name)
    enumMap[name] = norm
    enumNormMap[norm] = norm
    enumDefinitions[norm] = sourceEnums[name]
  }

  for (const [name, definition] of Object.entries(sourcePackets)) {
    mapPackets[name] = definition
    mapPackets[normName(name)] = definition
  }

  const types = {
    string: ["pstring", { countType: "varint" }],
    ByteArray: ["buffer", { countType: "varint" }],
    ShortString: ["pstring", { countType: "li16" }],
    ...extraTypes
  }

  for (const name of nativeTypes) types[name] = "native"

  const ctx = {
    typeMap, typeNormMap, enumMap, enumNormMap, enumDefinitions, mapPackets,
    typeDocs: sourceTypes,
    hintName: undefined,
    types,
    enumTypeCache: {},
    usedTypeNames
  }

  for (const name of Object.keys(sourceTypes)) {
    const key = typeMap[name]
    const definition = sourceTypes[name]
    ctx.hintName = key

    if (typeOverrides[key]) {
      types[key] = typeOverrides[key]
      continue
    }

    if (!Array.isArray(definition.fields)) {
      console.warn("unhandled type definition:", name, JSON.stringify(definition).slice(0, 200))
      types[key] = "void"
      continue
    }

    const fields = convertFields(definition.fields, ctx)

    if (fields.length === 1 && fields[0].name === key) {
      types[key] = fields[0].type
    } else {
      for (const field of fields) {
        if (field.name === key && field.type === key) field.type = "restBuffer"
      }

      types[key] = ["container", fields]
    }
  }

  const mappings = {}
  const switchField = {}

  for (const [name, definition] of Object.entries(sourcePackets)) {
    const packetType = packetName(name)
    ctx.hintName = undefined

    types[packetType] = ["container", convertFields(definition.fields || [], ctx)]
    if (definition.id !== undefined) mappings[definition.id] = packetType

    switchField[packetType] = packetType
  }

  ctx.hintName = undefined
  types.mcpe_packet = ["container", [
    { name: "name", type: ["mapper", { type: "varint", mappings }] },
    { name: "params", type: ["switch", { compareTo: "name", fields: switchField }] }
  ]]

  return prune(unwrap({ types }))
}

module.exports = { convert }