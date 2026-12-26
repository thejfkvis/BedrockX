function union(parts) {
  const u = [...new Set(parts)].filter(Boolean)
  if (u.length === 0) return "never"
  if (u.length === 1) return u[0]
  return u.join(" | ")
}

function wrap(t) {
  if (/[|&]/.test(t) && !/^\(.*\)$/.test(t)) return "(" + t + ")"
  return t
}

function arrayOf(t) {
  return wrap(t) + "[]"
}

function optional(t) {
  return wrap(t) + " | undefined"
}

function mergeFields(fields) {
  const out = []
  const index = new Map()
  for (const f of fields) {
    const i = index.get(f.name)
    if (i === undefined) {
      index.set(f.name, out.length)
      out.push({ name: f.name, type: f.type })
    } else {
      out[i] = { name: f.name, type: union([out[i].type, f.type]) }
    }
  }
  return out
}

function objectOf(fields) {
  const merged = mergeFields(fields)
  if (merged.length === 0) return "{}"
  const lines = merged.map(f => "  " + f.name + ": " + f.type + ";")
  return "{\n" + lines.join("\n") + "\n}"
}

module.exports = { union, wrap, arrayOf, optional, mergeFields, objectOf };
