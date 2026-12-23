const { rename } = require("../util/config")
const { typeIdent } = require("../util/names")

function createRegistry(types) {
  const byName = new Map(Object.entries(types))
  const ir = new Map()

  // protocol name → ts identifier; rename table wins on collision
  function identFor(name) {
    if (rename[name]) return rename[name]
    return typeIdent(name)
  }

  const get = name => byName.get(name)
  const has = name => byName.has(name)
  const names = () => [...byName.keys()]
  const cacheIR = (name, node) => ir.set(name, node)
  const getIR = name => ir.get(name)

  return { identFor, get, has, names, cacheIR, getIR, raw: types }
}

module.exports = { createRegistry };