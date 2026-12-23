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

function objectOf(fields) {
  if (fields.length === 0) return "{}"
  const lines = fields.map(f => "  " + f.name + ": " + f.type + ";")
  return "{\n" + lines.join("\n") + "\n}"
}

module.exports = { union, wrap, arrayOf, optional, objectOf };