function isContainer(def) {
    return Array.isArray(def) && def[0] === "container" && Array.isArray(def[1])
}

function resolveAlias(node, alias) {
    if (typeof node === "string") return alias.get(node) || node

    if (Array.isArray(node)) {
        const [tag, body] = node

        if (tag === "option") return [tag, resolveAlias(body, alias)]

        if (body && typeof body === "object") return [tag, resolveBody(tag, body, alias)]

        return node.map(v => resolveAlias(v, alias))
    }

    if (node && typeof node === "object") {
        const out = {}

        for (const [k, v] of Object.entries(node)) out[k] = resolveBody(k, v, alias)

        return out
    }

    return node
}

function resolveBody(key, value, alias) {
    switch (key) {
        case "mappings":
        case "name":
        case "compareTo":
        case "flags":
            return value
        case "fields":
            if (Array.isArray(value)) return value.map(field => {
                if (!field || typeof field !== "object") return field

                return { ...field, type: resolveAlias(field.type, alias) }
            })

            if (value && typeof value === "object") {
                const out = {}
                for (const [k, v] of Object.entries(value)) out[k] = resolveAlias(v, alias)
                return out
            }

            return value
        case "default":
            return resolveAlias(value, alias)
        case "type":
        case "countType":
        case "lengthType":
            return resolveAlias(value, alias)
        default:
            if (Array.isArray(value)) return value.map(v => resolveAlias(v, alias))

            if (value && typeof value === "object") {
                const out = {}

                for (const [k, v] of Object.entries(value)) out[k] = resolveBody(k, v, alias)
                    
                return out
            }

            return value
    }
}

function collectLabels(node, labels) {
    if (Array.isArray(node)) {
        const [tag, body] = node

        if (!body || typeof body !== "object") return

        switch (tag) {
            case "mapper":
            case "stringEnum":
                for (const label of Object.values(body.mappings || {})) labels.add(label)
                break;
            case "switch":
                for (const key of Object.keys(body.fields || {})) labels.add(key)
                if (typeof body.default === "string") labels.add(body.default)
                break
            case "option":
                return collectLabels(body, labels)
        }

        for (const value of Object.values(body)) collectLabels(value, labels)
    } else if (node && typeof node === "object") {
        for (const value of Object.values(node)) collectLabels(value, labels)
    }
}

function inlineScalarAliases(raw) {
    const types = raw.types
    const keep = new Set()

    for (const def of Object.values(types)) collectLabels(def, keep)
    if (Array.isArray(raw.before)) collectLabels(raw.before, keep)

    const inline = new Map()

    function targetOf(name, seen = new Set()) {
        if (seen.has(name)) return name
        seen.add(name)

        const def = types[name]
        if (typeof def === "string" && def !== "native") return targetOf(def, seen)

        return name
    }

    for (const [name, def] of Object.entries(types)) {
        if (name === "mcpe_packet" || typeof def !== "string" || def === "native") continue
        if (keep.has(name)) continue

        inline.set(name, targetOf(def))
    }

    if (inline.size === 0) return

    for (const name of inline.keys()) delete types[name]
    for (const name of Object.keys(types)) types[name] = resolveAlias(types[name], inline)

    if (Array.isArray(raw.before)) {
        for (const patch of raw.before) {
            if (!patch || !patch.types) continue

            for (const name of Object.keys(patch.types)) {
                patch.types[name] = resolveAlias(patch.types[name], inline)
            }
        }
    }
}

function findDuplicates(types) {
    const labels = new Set()
    for (const def of Object.values(types)) collectLabels(def, labels)

    const alias = new Map()

    while (true) {
        const groups = new Map()

        for (const [name, def] of Object.entries(types)) {
            if (alias.has(name) || !isContainer(def)) continue

            const key = JSON.stringify(resolveAlias(def, alias))

            let group = groups.get(key)
            if (!group) {
                group = []
                groups.set(key, group)
            }

            group.push(name)
        }

        let changed = false
        for (const group of groups.values()) {
            if (group.length < 2) continue

            const labelNames = group.filter(name => labels.has(name))

            const removable = labelNames.length > 1 ? [] : group.filter(name => !labels.has(name))
            if (removable.length === 0) continue

            const keepPool = labelNames.length === 1 ? labelNames : group
            const keep = [...keepPool].sort((a, b) => a.length - b.length || group.indexOf(a) - group.indexOf(b))[0]

            for (const name of removable) {
                if (name === keep) continue

                if (!alias.has(name)) {
                    alias.set(name, keep)
                    changed = true
                }
            }
        }

        if (!changed) break
    }

    for (const [from, to] of alias) {
        if (alias.has(to)) alias.set(from, alias.get(to))
    }

    return alias
}

function prune(raw) {
    if (!raw || !raw.types) return raw

    const alias = findDuplicates(raw.types)

    if (alias.size > 0) {
        for (const name of alias.keys()) delete raw.types[name]
        for (const name of Object.keys(raw.types)) raw.types[name] = resolveAlias(raw.types[name], alias)

        if (Array.isArray(raw.before)) {
            for (const patch of raw.before) {
                if (!patch || !patch.types) continue

                for (const name of Object.keys(patch.types)) {
                    patch.types[name] = resolveAlias(patch.types[name], alias)
                }
            }
        }
    }

    inlineScalarAliases(raw)

    return raw
}

module.exports = { prune, findDuplicates }