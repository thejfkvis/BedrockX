function collectLabels(types) {
    const labels = new Set()

    function walk(node) {
        if (Array.isArray(node)) {
            const [tag, body] = node
            if (!body || typeof body !== "object") return

            switch (tag) {
                case "mapper":
                case "stringEnum":
                    for (const value of Object.values(body.mappings || {})) labels.add(value)
                    break;
                case "switch":
                    for (const [key, value] of Object.entries(body.fields || {})) {
                        labels.add(key)
                        if (typeof value === "string") labels.add(value)
                    }

                    if (typeof body.default === "string") labels.add(body.default)
                        break;
                case "option":
                    return walk(body)
            }

            for (const value of Object.values(body)) walk(value)
        } else if (node && typeof node === "object") {
            for (const value of Object.values(node)) walk(value)
        }
    }

    for (const def of Object.values(types)) walk(def)

    return labels
}

function packetTypeNames(types) {
    const names = new Set()
    const mcpe = types && types.mcpe_packet
    if (!Array.isArray(mcpe) || !Array.isArray(mcpe[1])) return names

    for (const field of mcpe[1]) {
        if (!field || !Array.isArray(field.type)) continue
        const [tag, body] = field.type

        if (tag === "switch" && body && typeof body === "object") {
            for (const value of Object.values(body.fields || {})) {
                if (typeof value === "string") names.add(value)
            }
        }
    }

    return names
}

function singleField(typeName, types, seen) {
    if (typeof typeName !== "string" || seen.has(typeName)) return null

    seen.add(typeName)

    const def = types[typeName]
    if (typeof def === "string") return singleField(def, types, seen)

    if (Array.isArray(def) && def[0] === "container" && def[1].length === 1 && !def[1][0].anon) {
        return { field: def[1][0], typeName }
    }

    return null
}

function countTypeRefs(types) {
    const counts = new Map()

    function walk(node, key) {
        if (typeof node === "string") {
            if (key !== "name" && key !== "compareTo") {
                counts.set(node, (counts.get(node) || 0) + 1)
            }

            return
        }

        if (Array.isArray(node)) {
            for (const value of node) walk(value, key)
            return
        }

        if (node && typeof node === "object") {
            for (const [k, value] of Object.entries(node)) {
                if (k === "name" || k === "compareTo") continue
                walk(value, k)
            }
        }
    }

    for (const def of Object.values(types)) walk(def, "def")

    return counts
}

function flattenRef(node, types, seen = new Set()) {
    if (typeof node === "string") {
        const target = singleField(node, types, new Set(seen))
        if (!target) return node

        if (seen.has(target.typeName)) return node
        seen.add(target.typeName)

        return flattenRef(simplifyType(target.field.type, types), types, seen)
    }

    if (Array.isArray(node) && node[0] === "option") {
        return ["option", flattenRef(node[1], types, seen)]
    }

    return node
}

function simplifyField(field, types, ctx, taken) {
    if (!field || typeof field !== "object") return field

    const out = { ...field, type: flattenRef(simplifyType(field.type, types, ctx), types) }

    if (!field.anon && typeof field.type === "string" && field.name === field.type && ctx) {
        const innerName = ctx.innerNames.get(field.type)
        if (
            innerName &&
            innerName !== field.name &&
            ctx.refCounts.get(field.type) === 1 &&
            !ctx.labels.has(field.type) &&
            !ctx.packets.has(field.type) &&
            !(taken && taken.has(innerName))
        ) {
            out.name = innerName
        }
    }

    return out
}

function simplifyType(node, types, ctx) {
    if (!Array.isArray(node)) return node
    const [tag, body] = node

    if (tag === "container") {
        const taken = new Set(body.filter(Boolean).map(field => field.name))

        const fields = body.map(field => simplifyField(field, types, ctx, taken))
        if (fields.length === 1 && !fields[0].anon) return fields[0].type

        return [tag, fields]
    }

    if (tag === "array" && body && typeof body === "object") {
        return [tag, { ...body, type: simplifyType(body.type, types, ctx) }]
    }

    if (tag === "option" && body !== undefined) return [tag, simplifyType(body, types, ctx)]

    if (tag === "encapsulated" && body && typeof body === "object" && body.type !== undefined) {
        return [tag, { ...body, type: simplifyType(body.type, types, ctx) }]
    }

    if (tag === "switch" && body && typeof body === "object") {
        const fields = {}
        for (const [key, value] of Object.entries(body.fields || {})) fields[key] = simplifyType(value, types, ctx)

        const out = { ...body, fields }
        if (out.default !== undefined) out.default = simplifyType(out.default, types, ctx)

        return [tag, out]
    }

    return node
}

function unwrap(raw) {
    if (!raw || !raw.types) return raw

    const types = raw.types
    const labels = collectLabels(types)
    const packets = packetTypeNames(types)

    const innerNames = new Map()

    for (const name of Object.keys(types)) {
        const target = singleField(name, types, new Set())
        if (target) innerNames.set(name, target.field.name)
    }

    const ctx = { labels, packets, innerNames, refCounts: countTypeRefs(types) }

    for (const name of Object.keys(types)) {
        if (name === "mcpe_packet" || (!labels.has(name) && !packets.has(name))) continue

        const def = types[name]
        if (!Array.isArray(def) || def[0] !== "container") continue

        const taken = new Set(def[1].filter(Boolean).map(field => field.name))
        const fields = def[1].map(field => simplifyField(field, types, ctx, taken))

        types[name] = [def[0], fields]
    }

    for (const name of Object.keys(types)) {
        if (name === "mcpe_packet" || packets.has(name) || labels.has(name)) continue
        const def = types[name]
        if (Array.isArray(def) && def[0] === "container") types[name] = simplifyType(def, types, ctx)
    }

    return raw
}

module.exports = { unwrap, simplifyType }