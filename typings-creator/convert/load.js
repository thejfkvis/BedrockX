const fs = require("fs")
const { createProtocol } = require("../struc/protocol")

function load(file) {
  const raw = JSON.parse(fs.readFileSync(file, "utf8"))
  return createProtocol(overlays(raw))
}
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
function overlays(raw) {
  if (!Array.isArray(raw.before)) return raw
  const base = { ...raw }
  base.types = { ...(raw.types || {}) }
  for (const patch of raw.before) {
    if (patch.types) Object.assign(base.types, patch.types)
  }
  return base
}

module.exports = { load };