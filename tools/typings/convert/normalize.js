const ir = require("../struc/ir")

function normalize(protocol, registry) {
  for (const name of registry.names()) {
    const node = registry.getIR(name)
    if (node) registry.cacheIR(name, expand(node, registry))
  }

  for (const p of protocol.packets) {
    if (p.irFields) p.irVariants = expandFields(p.irFields, registry)
  }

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

      if (sw.default) {
        for (const bv of branchList(sw.default, registry)) walk(i + 1, [...current, ...bv])
      }

      return
    }

    const opts = f.anon ? anonVariants(f, registry) : [[{ name: f.name, type: expand(f.type, registry) }]]
    for (const o of opts) walk(i + 1, [...current, ...o])
  }

  walk(0, [])
  
  return variants
}

function branchList(node, registry, seen) {
  if (!node) return [[]];
  if (node.kind === "void") return [[]];
  if (node.kind === "container") return expandFields(node.fields, registry);
  if (node.kind === "union") return node.parts.flatMap(p => branchList(p, registry, seen));
  if (node.kind === "named") {
    const names = seen || new Set();
    if (names.has(node.name)) return [[{ name: "_anon", type: expand(node, registry) }]];
    const next = new Set(names);
    next.add(node.name);
    const target = registry.getIR(node.name);
    if (target && target.kind !== "primitive" && target.kind !== "native" && target.kind !== "literal") {
      return branchList(target, registry, next);
    }
  }
  return [[{ name: "_anon", type: expand(node, registry) }]];
}

function anonVariants(f, registry) {
  if (f.type.kind === "container") return expandFields(f.type.fields, registry)
  return [[{ name: f.name || "_anon", type: expand(f.type, registry) }]];
}

function narrow(fields, name, value) {
  return fields.map(f => {
    if (f.name === name && f.type.kind === "mapper") {
      return { ...f, type: ir.literal(value) };
    }
    return f;
  })
}

module.exports = { normalize }