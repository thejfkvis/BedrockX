const reserved = new Set([
  "string", "number", "boolean", "any", "unknown", "never", "void",
  "null", "undefined", "object", "symbol", "bigint", "true", "false",
  "class", "function", "default", "import", "export", "interface",
  "type", "enum", "const", "let", "var", "new", "typeof", "this",
  "super", "extends", "implements", "in", "of", "instanceof"
]);

function sanitise(name) {
  let n = String(name).replace(/[^A-Za-z0-9_]/g, "_")
  if (/^[0-9]/.test(n)) n = "_" + n
  if (reserved.has(n)) n = n + "_"
  return n
}
<<<<<<< HEAD
function ident(name) {
  return sanitise(name)
}
=======

function ident(name) {
  return sanitise(name)
}

>>>>>>> f19c51e (Modify typings)
function typeIdent(name) {
  let n = sanitise(name).replace(/(^|_)([a-z])/g, (_, __, c) => c.toUpperCase())
  n = n.replace(/_/g, "");
  if (!/^[A-Z]/.test(n)) n = "T" + n
  return n;
}

module.exports= { ident, typeIdent};