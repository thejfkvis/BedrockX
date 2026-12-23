const ir = require("../struc/ir")

function normalize(protocol, registry) {
  for (const name of registry.names()) {
    const node = registry.getIR(name)
    if (node) registry.cacheIR(name, expand(node, registry))
  }
<<<<<<< HEAD
  for (const p of protocol.packets) {
    if (p.irFields) p.irVariants = expandFields(p.irFields, registry)
  }
=======

  for (const p of protocol.packets) {
    if (p.irFields) p.irVariants = expandFields(p.irFields, registry)
  }

>>>>>>> f19c51e (Modify typings)
  return protocol
}

function expand(node, registry) {
  switch (node.kind) {
    case "container": return expandContainer(node, registry)
    case "array": return ir.array(node.countType, expand(node.element, registry))
    case "option": return ir.option(expand(node.inner, registry))
    case "encapsulated": return ir.encapsulated(node.lengthType, expand(node.inner, registry))
    default: return node
  }
}

function expandContainer(node, registry) {
  const variants = expandFields(node.fields, registry)
  if (variants.length === 1) return ir.container(variants[0])
  return ir.unionNode(variants.map(fs => ir.container(fs)))
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function expandFields(fields, registry) {
  const variants = []

  function walk(i, current) {
    if (i >= fields.length) { variants.push(current); return }
    const f = fields[i]

    if (f.anon && f.type.kind === "switch") {
      const sw = f.type
      const discrName = typeof sw.compareTo === "string" ? sw.compareTo : null

      for (const [k, v] of Object.entries(sw.cases)) {
        const narrowed = discrName ? narrow(current, discrName, k) : current
        for (const bv of branchList(v, registry)) walk(i + 1, [...narrowed, ...bv])
      }
<<<<<<< HEAD
      if (sw.default) {
        for (const bv of branchList(sw.default, registry)) walk(i + 1, [...current, ...bv])
      }
=======

      if (sw.default) {
        for (const bv of branchList(sw.default, registry)) walk(i + 1, [...current, ...bv])
      }

>>>>>>> f19c51e (Modify typings)
      return
    }

    const opts = f.anon ? anonVariants(f, registry) : [[{ name: f.name, type: expand(f.type, registry) }]]
    for (const o of opts) walk(i + 1, [...current, ...o])
  }
<<<<<<< HEAD
  walk(0, [])
=======

  walk(0, [])

>>>>>>> f19c51e (Modify typings)
  return variants
}

function branchList(node, registry) {
  if (node.kind === "void") return [[]];
  if (node.kind === "container") return expandFields(node.fields, registry)
<<<<<<< HEAD
  return [[{ name: "_anon", type: expand(node, registry) }]]
}
function anonVariants(f, registry) {
  if (f.type.kind === "container") return expandFields(f.type.fields, registry)
  return [[{ name: f.name || "_anon", type: expand(f.type, registry) }]];
}
=======

  return [[{ name: "_anon", type: expand(node, registry) }]]
}

function anonVariants(f, registry) {
  if (f.type.kind === "container") return expandFields(f.type.fields, registry)

  return [[{ name: f.name || "_anon", type: expand(f.type, registry) }]];
}

>>>>>>> f19c51e (Modify typings)
function narrow(fields, name, value) {
  return fields.map(f => {
    if (f.name === name && f.type.kind === "mapper") {
      return { ...f, type: ir.literal(value) };
    }
<<<<<<< HEAD
=======
    
>>>>>>> f19c51e (Modify typings)
    return f;
  })
}

module.exports = { normalize }