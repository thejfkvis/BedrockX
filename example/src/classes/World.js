const crypto = require('node:crypto')
const XboxAPI = require('./Xbox.js')
const SESSION_HOST = 'sessiondirectory.xboxlive.com'
const PROFILE_HOST = 'profile.xboxlive.com'
const SESSION_CONTRACT = '107'
const PROFILE_CONTRACT = '3'
const MINECRAFT_SCID = '4fc10100-5f7a-4470-899b-280835760c07'
const XBOX_LIVE_PARTY = 'https://xboxlive.com/'
const XBOX_LIVE_PARTY_FALLBACK = 'http://xboxlive.com'
const RTA_URL = 'wss://rta.xboxlive.com/connect'
const RTA_PROTOCOL = 'rta.xboxlive.com.V2'
const CONNECTIONS_RESOURCE = 'https://sessiondirectory.xboxlive.com/connections/'
const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const PLAYER_KEY = /player|host|owner|play.?fab|entity|user|member|xbox/i
const NOT_PLAYER_KEY = /scid|template|session.?name|^name$|world.?id|level.?id|^id$/i
const isXuid = (value) => /^\d{5,20}$/.test(String(value).trim())
const text = (value) => (value === undefined || value === null || value === '' ? undefined : String(value))
const num = (value) => (Number.isFinite(Number(value)) && value !== '' && value !== null && value !== undefined ? Number(value) : undefined)
function findNetworkId(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 6) return undefined
    for (const [key, v] of Object.entries(value)) {
        if (/nether.?net/i.test(key) && ['string', 'number', 'bigint'].includes(typeof v) && /^\d{5,}$/.test(String(v))) return String(v)
    }
    for (const v of Object.values(value)) {
        const found = findNetworkId(v, depth + 1)
        if (found) return found
    }
    return undefined
}
function collectGuids(value, out, depth = 0, key = '') {
    if (depth > 8 || value === null || value === undefined) return
    if (typeof value === 'string') {
        if (GUID.test(value) && !NOT_PLAYER_KEY.test(key)) out.push({ guid: value.toLowerCase(), key })
        return
    }
    if (typeof value !== 'object') return
    for (const [k, v] of Object.entries(value)) {
        collectGuids(v, out, depth + 1, k)
        if (GUID.test(k) && PLAYER_KEY.test(key)) out.push({ guid: k.toLowerCase(), key })
    }
}
function findPlayerGuids(...sources) {
    const found = []
    for (const source of sources) collectGuids(source, found)
    const ranked = [...found.filter((f) => PLAYER_KEY.test(f.key)), ...found.filter((f) => !PLAYER_KEY.test(f.key))]
    return [...new Set(ranked.map((f) => f.guid))]
}
function findPlayFabId(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 6) return undefined
    for (const [key, v] of Object.entries(value)) {
        if (/play.?fab/i.test(key) && typeof v === 'string' && v.length > 3) return v
    }
    for (const v of Object.values(value)) {
        const found = findPlayFabId(v, depth + 1)
        if (found) return found
    }
    return undefined
}
function findAddress(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 6) return undefined
    if (!Array.isArray(value)) {
        let host
        let port
        for (const [key, v] of Object.entries(value)) {
            if (/^(host.?ip(.?address)?|ip(.?address)?|server.?(ip|address))$/i.test(key) && typeof v === 'string' && v.trim()) host = v.trim()
            else if (/^(host.?port|port|server.?port)$/i.test(key) && Number.isFinite(Number(v)) && Number(v) > 0) port = Number(v)
        }
        if (host) return { host, port }
    }
    for (const v of Object.values(value)) {
        const found = findAddress(v, depth + 1)
        if (found) return found
    }
    return undefined
}
function parseWorld(handle, session) {
    const props = { ...(handle?.customProperties ?? {}), ...(session?.properties?.custom ?? {}) }
    const ref = handle?.sessionRef ?? session?.sessionRef ?? null
    const transportLayer = num(props.TransportLayer ?? props.transportLayer)
    const networkId = text(props.NetherNetId ?? props.netherNetId ?? props.NetherNetID) ?? findNetworkId(props) ?? findNetworkId(session) ?? findNetworkId(handle)
    return {
        ownerXuid: text(props.ownerId ?? handle?.ownerXuid ?? handle?.owners?.[0]),
        hostName: text(props.hostName),
        name: text(props.worldName) ?? text(props.hostName),
        worldType: text(props.worldType),
        version: text(props.version),
        protocol: num(props.protocol),
        memberCount: num(props.MemberCount ?? props.memberCount),
        maxMemberCount: num(props.MaxMemberCount ?? props.maxMemberCount),
        joinability: text(props.Joinability ?? props.joinability),
        transportLayer,
        networkId,
        address: findAddress(props),
        playFabId: findPlayFabId(props) ?? findPlayFabId(session) ?? findPlayFabId(handle),
        playerGuids: findPlayerGuids(props, session?.members, session?.properties, handle?.customProperties),
        nethernet: networkId !== undefined && (transportLayer === undefined || transportLayer === 2),
        sessionRef: ref,
        properties: props
    }
}
function extractConnectionId(msg) {
    for (const part of msg.slice(3)) {
        let value = part
        if (typeof value === 'string') {
            try { value = JSON.parse(value) } catch { continue }
        }
        const id = value?.ConnectionId ?? value?.connectionId
        if (id) return String(id)
    }
    return undefined
}
function openRta({ authorization, timeoutMs = 10000 }) {
    const WebSocket = require('ws')
    return new Promise((resolve, reject) => {
        const ws = new WebSocket(RTA_URL, RTA_PROTOCOL, { headers: { Authorization: authorization } })
        const timer = setTimeout(() => {
            try { ws.close() } catch { }
            reject(new Error('Timed out opening the Xbox real time activity connection'))
        }, timeoutMs)
        timer.unref?.()
        ws.on('open', () => ws.send(JSON.stringify([1, 1, CONNECTIONS_RESOURCE])))
        ws.on('unexpected-response', (_req, res) => {
            clearTimeout(timer)
            reject(new Error(`Real time activity connection refused with HTTP ${res?.statusCode}`))
        })
        ws.on('message', (data) => {
            let msg
            try { msg = JSON.parse(typeof data === 'string' ? data : data.toString('utf8')) } catch { return }
            if (Array.isArray(msg) && msg[0] === 2 && msg[1] === 1) {
                clearTimeout(timer)
                const connectionId = extractConnectionId(msg)
                if (msg[2] !== 0 || !connectionId) {
                    try { ws.close() } catch { }
                    reject(new Error(`Real time activity subscribe failed with code ${msg[2]}`))
                    return
                }
                resolve({ ws, connectionId })
            }
        })
        ws.on('error', (err) => {
            clearTimeout(timer)
            reject(err)
        })
        ws.on('close', () => {
            clearTimeout(timer)
            reject(new Error('The Xbox real time activity connection closed early'))
        })
    })
}
class WorldAPI extends XboxAPI {
    constructor() {
        super()
    }
    async authorization() {
        try {
            return await this.getXboxToken(XBOX_LIVE_PARTY)
        } catch {
            return this.getXboxToken(XBOX_LIVE_PARTY_FALLBACK)
        }
    }
    async json(host, path, { method = 'GET', body, contract = SESSION_CONTRACT } = {}) {
        const init = {
            method,
            headers: {
                'accept': 'application/json',
                'content-type': 'application/json',
                'x-xbl-contract-version': contract,
                'accept-language': 'en-US',
                'authorization': await this.authorization()
            }
        }
        if (body !== undefined) init.body = JSON.stringify(body)
        const res = await fetch(`https://${host}${path}`, init)
        if (res.status !== 200 && res.status !== 201) {
            const detail = await res.text().catch(() => '')
            throw new Error(`${method} ${path} failed with HTTP ${res.status}${detail ? ` ${detail.slice(0, 200)}` : ''}`)
        }
        const raw = await res.text()
        return JSON.parse(raw.replace(/("[^"]*nether[^"]*"\s*:\s*)(\d{16,})/gi, '$1"$2"'))
    }
    async selfXuid() {
        await this.authorization()
        if (this.xuid) return this.xuid
        throw new Error('Could not work out the account XUID')
    }
    getSession(ref) {
        return this.json(SESSION_HOST, `/serviceconfigs/${ref.scid}/sessionTemplates/${ref.templateName}/sessions/${ref.name}`)
    }
    async getProfiles(xuids) {
        if (!xuids.length) return []
        const data = await this.json(PROFILE_HOST, '/users/batch/profile/settings', {
            method: 'POST',
            contract: PROFILE_CONTRACT,
            body: { userIds: xuids.map(String), settings: ['Gamertag'] }
        })
        return (data.profileUsers ?? []).map((user) => ({
            xuid: String(user.id),
            gamertag: user.settings?.find((s) => s.id === 'Gamertag')?.value
        }))
    }
    async resolveXuid(value) {
        const input = String(value).trim()
        if (isXuid(input)) return input
        const data = await this.json(PROFILE_HOST, `/users/gt(${encodeURIComponent(input)})/profile/settings?settings=Gamertag`, { contract: PROFILE_CONTRACT })
        const xuid = data?.profileUsers?.[0]?.id
        if (!xuid) throw new Error(`Could not find the Xbox account "${input}"`)
        return String(xuid)
    }
    async listFriendWorlds() {
        const self = await this.selfXuid()
        const data = await this.json(SESSION_HOST, '/handles/query?include=relatedInfo,customProperties', {
            method: 'POST',
            body: {
                type: 'activity',
                scid: MINECRAFT_SCID,
                owners: { people: { moniker: 'people', monikerXuid: self } }
            }
        })
        const worlds = []
        for (const handle of data?.results ?? []) {
            let world = parseWorld(handle, null)
            if ((!handle.customProperties || !world.networkId) && handle.sessionRef) {
                try {
                    world = parseWorld(handle, await this.getSession(handle.sessionRef))
                } catch {
                    if (!handle.customProperties) continue
                }
            }
            if (!world.ownerXuid && handle.ownerXuid) world.ownerXuid = String(handle.ownerXuid)
            worlds.push(world)
        }
        try {
            const owners = [...new Set(worlds.map((w) => w.ownerXuid).filter(Boolean))]
            const names = new Map((await this.getProfiles(owners)).map((p) => [p.xuid, p.gamertag]))
            for (const world of worlds) world.owner = names.get(world.ownerXuid)
        } catch {
        }
        return worlds
    }
    async resolve(target) {
        if (target && typeof target === 'object' && target.networkId !== undefined) return target
        const xuid = await this.resolveXuid(target)
        const worlds = (await this.listFriendWorlds()).filter((w) => w.ownerXuid === xuid)
        if (!worlds.length) {
            throw new Error(`${target} is not hosting a world you can see. They must be your friend, online, and have their world open to friends.`)
        }
        const world = worlds.find((w) => w.nethernet) ?? worlds[0]
        if (world.networkId === undefined) {
            throw new Error(`Found ${target}'s world but its session has no NetherNet id (transport ${world.transportLayer ?? 'unknown'}).`)
        }
        if (!world.nethernet) {
            throw new Error(`${target}'s world uses transport ${world.transportLayer ?? 'unknown'}. This relay is NetherNet only, so it can't join it.`)
        }
        return world
    }
    async refresh(world) {
        const session = world.sessionRef ? await this.getSession(world.sessionRef) : null
        return session ? parseWorld({ sessionRef: world.sessionRef, ownerXuid: world.ownerXuid }, session) : world
    }
    async joinSession(world) {
        if (!world?.sessionRef) throw new Error('This world has no session to join')
        const xuid = await this.selfXuid()
        const authorization = await this.authorization()
        const ref = world.sessionRef
        const path = `/serviceconfigs/${ref.scid}/sessionTemplates/${ref.templateName}/sessions/${ref.name}`
        let rta = null
        try {
            rta = await openRta({ authorization })
            rta.ws.on('error', () => { })
        } catch {
        }
        try {
            await this.json(SESSION_HOST, path, {
                method: 'PUT',
                body: {
                    members: {
                        me: {
                            constants: { system: { xuid: String(xuid), initialize: true } },
                            properties: {
                                system: rta
                                    ? { active: true, connection: rta.connectionId, subscription: { id: crypto.randomUUID().toUpperCase(), changeTypes: ['everything'] } }
                                    : { active: false }
                            }
                        }
                    }
                }
            })
        } catch (err) {
            try { rta?.ws.close() } catch { }
            throw err
        }
        let left = false
        return {
            leave: async () => {
                if (left) return
                left = true
                try {
                    await this.json(SESSION_HOST, path, { method: 'PUT', body: { members: { me: null } } })
                } catch { }
                try { rta?.ws.close() } catch { }
            }
        }
    }
    async awaitNonce(world, { timeoutMs = 15000 } = {}) {
        const xuid = String(this.xuid ?? '')
        const deadline = Date.now() + timeoutMs
        while (Date.now() < deadline) {
            try {
                const fresh = await this.getSession(world.sessionRef)
                const nonces = fresh?.properties?.custom?.nonces ?? {}
                if (xuid && nonces[xuid]) return String(nonces[xuid])
            } catch {
            }
            await new Promise((resolve) => setTimeout(resolve, 1000))
        }
        return undefined
    }
}
const GUIDS = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
function destinationFor(api, world) {
  const ids = [...new Set([...(world.playerGuids ?? []), world.playFabId, world.ownerXuid, world.networkId].filter(Boolean).map(String))]
  const guids = ids.filter(id => GUIDS.test(id))
  const transports = [...(guids.length ? ['NETHERNET_JSONRPC'] : []), 'NETHERNET']
  const forced = process.env.WORLD_SIGNALING
  let session
  return {
    transport: transports[0],
    transports: forced ? [forced] : transports,
    networkId: world.networkId,
    remoteIds: guids,
    async prepare() {
      if (!session) {
        try {
          session = await api.joinSession(world)
        } catch (err) {
        }
      }
      const nonce = session ? await api.awaitNonce(world) : undefined
      return { nonce, version: world.version, protocolVersion: world.protocol }
    },
    async release() {
      await session?.leave()
      session = undefined
    }
  }
}
module.exports = { WorldAPI, parseWorld, destinationFor }
