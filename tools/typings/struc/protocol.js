function createProtocol(raw) {
  return {
    types: raw.types || {},
    packets: collectPackets(raw)
  }
}

function packetFields(def) {
  if (Array.isArray(def) && def[0] === "container" && Array.isArray(def[1])) return def[1]
  if (def && Array.isArray(def.fields)) return def.fields
  return null
}

function directionFor(name, def) {
  const label = def && !Array.isArray(def) ? (def.bound || def.direction) : null
  if (label === "client" || label === "toClient") return "toClient"
  if (label === "server" || label === "toServer") return "toServer"
  if (/^(Clientbound|ServerToClient)/.test(name)) return "toClient"
  if (/^(Serverbound|ClientToServer)/.test(name)) return "toServer"
  return "both"
}

function collectMcpePackets(raw) {
  const types = raw.types || {}
  const def = types.mcpe_packet
  const body = packetFields(def)
  if (!Array.isArray(body)) return []

  const ids = new Map()
  const targets = new Map()

  for (const field of body) {
    if (!field || !Array.isArray(field.type)) continue
    const [tag, args] = field.type
    if (tag === "mapper") {
      for (const [id, name] of Object.entries((args && args.mappings) || {})) {
        if (typeof name !== "string") continue
        ids.set(name, Number(id))
        if (!targets.has(name)) targets.set(name, name)
      }
    } else if (tag === "switch") {
      for (const [name, value] of Object.entries((args && args.fields) || {})) {
        if (typeof value === "string" && types[value]) targets.set(name, value)
      }
    }
  }

  return [...targets].map(([shortName, typeName]) => ({
    state: "play",
    direction: directionFor(shortName, types[typeName]),
    fullName: typeName,
    shortName,
    id: ids.get(shortName) ?? 0,
    fields: packetFields(types[typeName]) || []
  }))
}

function collectPackets(raw) {
  const out = [];
  const states = ["handshake", "status", "login", "play", "configuration"];

  const push = (state, dir, name, def, direction) => {
    if (!def) return
    const fields = packetFields(def)
    if (!fields) return
    const id = def && !Array.isArray(def) && def.id !== undefined ? def.id : 0

    out.push({
      state, direction: direction || dir, fullName: name,
      shortName: name.replace(/^packet_/, ""),
      id, fields
    })
  }

  for (const s of states) {
    const block = raw[s]
    if (!block) continue
    for (const dir of ["toServer", "toClient"]) {
      const bucket = block[dir] && block[dir].types
      if (!bucket) continue
      for (const [name, def] of Object.entries(bucket)) push(s, dir, name, def)
    }
  }
  
  if (out.length === 0) {
    for (const dir of ["toServer", "toClient"]) {
      const bucket = raw[dir] && raw[dir].types
      if (!bucket) continue
      for (const [name, def] of Object.entries(bucket)) push("play", dir, name, def)
    }
  }

  if (out.length === 0 && raw.types) {
    const mcpePackets = collectMcpePackets(raw)
    for (const packet of mcpePackets) out.push(packet)
  }

  if (out.length === 0 && raw.types) {
    for (const [name, def] of Object.entries(raw.types)) {
      if (!name.startsWith("packet_")) continue
      const dir = (def && (def.bound === "client" || def.direction === "toClient")) ? "toClient" : "toServer"
      push("play", dir, name, def)
    }
  }
  
  if (out.length === 0) {
    for (const [name, def] of Object.entries(raw)) {
      if (name === "types" || name === "before") continue
      if (!name.startsWith("packet_")) continue
      const dir = (def && (def.bound === "client" || def.direction === "toClient")) ? "toClient" : "toServer"
      push("play", dir, name, def)
    }
  }

  if (out.length === 0) {
    console.warn("collectPackets: 0 packets found")
    console.warn("  root keys:", Object.keys(raw).join(", "))
  }

  return out
}

module.exports = { createProtocol, collectPackets };