function createProtocol(raw) {
  return {
    types: raw.types || {},
    packets: collectPackets(raw)
  }
}

function collectPackets(raw) {
  const out = [];
  const states = ["handshake", "status", "login", "play", "configuration"];

  const push = (state, dir, name, def) => {
    if (!def) return
    let fields = null
    let id = 0
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
    if (Array.isArray(def) && def[0] === "container" && Array.isArray(def[1])) {
      fields = def[1]
    } else if (def.id !== undefined && Array.isArray(def.fields)) {
      fields = def.fields
      id = def.id
    }
<<<<<<< HEAD
    if (!fields) return
=======

    if (!fields) return

>>>>>>> f19c51e (Modify typings)
    out.push({
      state, direction: dir, fullName: name,
      shortName: name.replace(/^packet_/, ""),
      id, fields
    })
  }

  for (const s of states) {
    const block = raw[s]
    if (!block) continue
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
    for (const dir of ["toServer", "toClient"]) {
      const bucket = block[dir] && block[dir].types
      if (!bucket) continue
      for (const [name, def] of Object.entries(bucket)) push(s, dir, name, def)
    }
  }
<<<<<<< HEAD
=======
  
>>>>>>> f19c51e (Modify typings)
  if (out.length === 0) {
    for (const dir of ["toServer", "toClient"]) {
      const bucket = raw[dir] && raw[dir].types
      if (!bucket) continue
      for (const [name, def] of Object.entries(bucket)) push("play", dir, name, def)
    }
  }
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
  if (out.length === 0 && raw.types) {
    for (const [name, def] of Object.entries(raw.types)) {
      if (!name.startsWith("packet_")) continue
      const dir = (def && (def.bound === "client" || def.direction === "toClient")) ? "toClient" : "toServer"
      push("play", dir, name, def)
    }
  }
<<<<<<< HEAD
=======
  
>>>>>>> f19c51e (Modify typings)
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