const { EventEmitter } = require('node:events')
const { WebSocket } = require('ws')
const { SignalStructure } = require('../nethernet/index')
const { v4 } = require("uuid")
const JSONBigInt = require('json-bigint')({ useNativeBigInt: true })

const MessageType = {
    RequestPing: 0,
    Signal: 1,
    Credentials: 2
}

const MAX_RETRIES = 5

class NethernetSignal extends EventEmitter {
    constructor(networkId, authflow, version) {
        super()
        this.networkId = networkId
        this.authflow = authflow
        this.version = version
        this.ws = null
        this.credentials = []

        this.pingInterval = null
        this.reconnectTimer = null
        this.retryCount = 0
        this.destroyed = false
        this.lastLiveness = 0
    }

    emitError(err) {
        if (this.listenerCount('error')) this.emit('error', err)
    }

    waitForCredentials(timeout = 15000) {
        return new Promise((resolve, reject) => {
            let timer = null
            const cleanup = () => {
                clearTimeout(timer)
                this.off('credentials', onCredentials)
                this.off('error', onError)
                this.off('destroyed', onDestroyed)
            }

            const onCredentials = (credentials) => {
                cleanup()
                resolve(credentials)
            }

            const onError = (err) => {
                cleanup()
                reject(err instanceof Error ? err : new Error(String(err)))
            }
            const onDestroyed = () => {
                cleanup()
                reject(new Error('Signal destroyed'))
            }

            timer = setTimeout(() => {
                cleanup()
                reject(new Error("Timed out waiting for credentials"))
            }, timeout)

            this.once('credentials', onCredentials)
            this.once('error', onError)
            this.once('destroyed', onDestroyed)
        })
    }

    async connect() {
        if (this.ws?.readyState === WebSocket.OPEN) throw new Error('Already connected signaling server');
        this.destroyed = false

        await this.init()

        if (this.destroyed) throw new Error('Signal destroyed')

        await this.waitForCredentials(15000)
    }

    async destroy(resume = false) {
        this.destroyed = !resume

        if (this.pingInterval) {
            clearInterval(this.pingInterval)
            this.pingInterval = null
        }

        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer)
            this.reconnectTimer = null
        }

        const ws = this.ws
        this.ws = null

        if (ws) {
            ws.removeAllListeners("open")
            ws.removeAllListeners("close")
            ws.removeAllListeners("message")
            ws.removeAllListeners("error")

            ws.on("error", () => { })

            if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
                await new Promise((resolve) => {
                    let timer = null
                    const done = () => {
                        clearTimeout(timer)
                        resolve()
                    }

                    ws.once("close", done)
                    ws.once("error", done)
                    timer = setTimeout(done, 2000)
                    timer.unref?.()

                    try {
                        ws.close(1000, "Normal Closure")
                    } catch {
                        done()
                    }
                })
            }
        }

        if (!resume) this.emit('destroyed')

        if (resume) return this.reconnectWithBackoff()
    }

    async reconnectWithBackoff() {
        if (this.destroyed) return

        if (this.retryCount >= MAX_RETRIES) {
            this.emitError(new Error("Signal reconnection failed after max retries"));
            return;
        }

        await new Promise((resolve) => {
            this.reconnectTimer = setTimeout(() => {
                this.reconnectTimer = null
                resolve()
            }, 15000)
        })

        if (this.destroyed) return

        try {
            await this.init()
        } catch (e) {
            if (!this.destroyed) this.emitError(e instanceof Error ? e : new Error(String(e)))
        }
    }

    async init() {
        const xbl = await this.authflow.getMinecraftBedrockServicesToken({ version: this.version, verison: this.version })
        if (this.destroyed) return

        const address = `wss://signal.franchise.minecraft-services.net/ws/v1.0/signaling/${this.networkId}`

        const ws = new WebSocket(address, { headers: { Authorization: xbl.mcToken, "session-id": this.networkId, "request-id": v4() } })
        this.ws = ws
        this.lastLiveness = Date.now()

        ws.on("open", () => this.onOpen())
        ws.on("close", (code, reason) => this.onClose(code, reason.toString()))
        ws.on("error", (err) => this.onError(err))
        ws.on("message", (data) => this.onMessage(data))

        if (!this.pingInterval) {
            this.pingInterval = setInterval(() => {
                if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return

                this.ws.send(JSON.stringify({ Type: MessageType.RequestPing }))

                if (Date.now() - this.lastLiveness > 60000) {
                    try {
                        this.ws.terminate?.()
                    } catch { }
                }
            }, 2000)
        }
    }

    onOpen() {
        this.retryCount = 0
        this.lastLiveness = Date.now()
    }

    onError(err) { }

    async onClose(code, reason) {
        if (this.ws === null && this.pingInterval) {
            clearInterval(this.pingInterval)
            this.pingInterval = null
        }

        if (this.destroyed) return

        // 1006 closure
        // 1011 error
        // 4401 unauthorized
        const retryable = [1006, 1011, 4401].includes(code) || code === 0

        if (retryable && this.retryCount < MAX_RETRIES) {
            this.retryCount++
            await this.destroy(true)
        } else {
            await this.destroy(false)
            this.emitError(new Error(`Signal closed: ${code} ${reason}`))
        }
    }

    onMessage(res) {
        this.lastLiveness = Date.now()

        let message = null

        try {
            if (typeof res === "string") {
                message = JSON.parse(res)
            } else if (Buffer.isBuffer(res)) {
                message = JSON.parse(res.toString("utf8"))
            } else {
                return
            }
        } catch (error) {
            return
        }

        switch (message.Type) {
            case MessageType.Credentials:
                if (message.From !== "Server") return
                this.credentials = parseTurnServers(message.Message)
                this.emit("credentials", this.credentials)
                break
            case MessageType.Signal:
                const signal = SignalStructure.fromString(message.Message)
                signal.networkId = message.From
                this.emit("signal", signal)
                break
            case MessageType.RequestPing:
                if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ Type: MessageType.RequestPing }))
                break
            default:
                break
        }
    }

    write(signal) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) throw new Error('WebSocket not connected')

        const message = JSONBigInt.stringify({ Type: MessageType.Signal, To: signal.serverNetworkId, Message: signal.toString() })

        this.ws.send(message)
    }
}

module.exports = { NethernetSignal }

function parseTurnServers(dataString) {
    const iceServers = []
    const TurnAuthServers = JSON.parse(dataString)?.TurnAuthServers ?? []

    for (const server of TurnAuthServers) {
        const urls = server?.Urls ?? []
        const username = typeof server?.Username === "string" ? server.Username : undefined
        const credential = typeof server?.Password === "string" ? server.Password : (typeof server?.Credential === "string" ? server.Credential : undefined)

        for (const rawUrl of urls) {
            const parsedUrl = parseIceUrl(rawUrl)
            if (!parsedUrl) continue

            const urlCandidates = new Set([formatIceUrl(parsedUrl)])

            if (parsedUrl.isTurn) {
                if (parsedUrl.transport !== "tcp") urlCandidates.add(formatIceUrl({ ...parsedUrl, transport: "tcp" }))
                if (parsedUrl.scheme !== "turns") urlCandidates.add(formatIceUrl({ ...parsedUrl, scheme: "turns", port: 5349, transport: "tcp" }))
            }

            for (const url of urlCandidates) {
                parsedUrl.isTurn ? iceServers.push({ urls: url, username, credential }) : iceServers.push({ urls: url })
            }
        }
    }

    return iceServers
}

function parseIceUrl(url) {
    const match = url.trim().match(/^(?<scheme>stuns?|turns?)(?::\/\/|:)?(?<host>[^:?\s]+)(?::(?<port>\d+))?(?:\?(?<query>.*))?$/i)
    if (!match || !match.groups) return null

    const scheme = match.groups.scheme.toLowerCase()
    const hostname = match.groups.host
    const port = match.groups.port ? parseInt(match.groups.port, 10) : defaultPortForScheme(scheme)

    if (!hostname || Number.isNaN(port)) return null

    const isTurn = scheme.startsWith("turn")

    let transport
    if (scheme === "turns") transport = "tcp"

    if (isTurn) transport = match.groups.query?.split("&").find(param => param.startsWith("transport="))?.split("=")[1] ?? "udp"

    return { scheme, hostname, port, transport, isTurn }
}

function formatIceUrl(parsed) {
    const protocol = parsed.scheme
    const base = `${protocol}:${parsed.hostname}:${parsed.port}`

    if (!parsed.isTurn) return base

    return `${base}?transport=${parsed.transport ?? "udp"}`
}

function defaultPortForScheme(scheme) {
    return scheme === "stuns" ? 3478 : 5349
}