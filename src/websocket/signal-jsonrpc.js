const { EventEmitter, once } = require('node:events')
const { WebSocket } = require('ws')
const { SignalStructure } = require('../nethernet/index')
const { v4fast: v4 } = require("uuid-1345")
const JSONBigInt = require('json-bigint')({ useNativeBigInt: true })

const MAX_RETRIES = 5

class NethernetJSONRPC extends EventEmitter {
    constructor(networkId, authflow, version, serverNetworkId, remoteIds) {
        super()
        this.networkId = networkId
        this.serverNetworkId = serverNetworkId
        this.remoteIds = Array.isArray(remoteIds) && remoteIds.length ? [...new Set(remoteIds.map(String))] : null
        this.authflow = authflow
        this.version = version
        this.ws = null

        this.pingInterval = null
        this.reconnectTimer = null
        this.retryCount = 0
        this.destroyed = false
        this.lastLiveness = 0
        this.connectionId = null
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
                reject(new Error('Timed out waiting for credentials'))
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

        const address = `https://signal.franchise.minecraft-services.net/ws/v1.0/messaging/connect`;

        const ws = new WebSocket(address, { headers: { Authorization: xbl.mcToken, "session-id": v4(), "request-id": v4() } })
        this.ws = ws
        this.lastLiveness = Date.now()

        ws.on("open", () => this.onOpen())
        ws.on("close", (code, reason) => this.onClose(code, reason.toString()))
        ws.on("error", (err) => this.onError(err))
        ws.on("message", (data) => this.onMessage(data))

        if (!this.pingInterval) {
            this.pingInterval = setInterval(() => {
                if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return

                this.ws.send(JSON.stringify({ params: {}, jsonrpc: "2.0", method: "System_Ping_v1_0", id: v4() }))

                if (Date.now() - this.lastLiveness > 120000) {
                    try {
                        this.ws.terminate?.()
                    } catch { }
                }
            }, 60000)
        }
    }

    onOpen() {
        this.retryCount = 0
        this.lastLiveness = Date.now()
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({
                params: {},
                jsonrpc: "2.0",
                method: "Signaling_TurnAuth_v1_0",
                id: v4()
            }))
        }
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
        const retryable = [1000, 1006, 1011, 4401].includes(code) || code === 0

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

        if (Array.isArray(message.result?.TurnAuthServers)) {
            this.credentials = message.result.TurnAuthServers.map(server => ({
                urls: server.Urls,
                username: server.Username,
                credential: server.Password
            }))

            this.emit("credentials", this.credentials)

            return
        }

        if (this.ws?.readyState === WebSocket.OPEN) {
            switch (message.method) {
                case "System_Pong_v1_0":
                    this.ws.send(JSON.stringify({ id: message.id, result: null, jsonrpc: "2.0" }))
                    break
                case "Signaling_ReceiveMessage_v1_0":
                    this.ws.send(JSON.stringify({ id: message.id, result: null, jsonrpc: "2.0" }))

                    const params = Array.isArray(message.params) ? message.params : message.params ? [message.params] : []

                    for (const param of params) {
                        this.sendDeliveryNotification(param.From, param.Id)

                        let signalMessage = param.Message
                        let netherNetId
                        try {
                            const parsed = JSON.parse(param.Message)

                            switch (parsed.method) {
                                case "Signaling_WebRtc_v1_0":
                                    if (parsed.params?.message) signalMessage = parsed.params.message
                                    netherNetId = parsed.params?.netherNetId
                                    break
                                case "Signaling_DeliveryNotification_V1_0":
                                    continue
                            }
                        } catch (e) {
                            console.error(e)
                        }

                        if (String(signalMessage).includes("could not be delivered")) continue

                        let signal = SignalStructure.fromString(signalMessage)
                        signal.connectionId = BigInt(signal.connectionId)
                        signal.networkId = netherNetId ?? this.networkId
                        signal.serverNetworkId = param.From ?? this.serverNetworkId

                        this.emit("signal", signal)
                    }
                    break
                default:
                    break
            }
        }
    }

    write(signal) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) throw new Error('WebSocket not connected')

        if (signal.type === "CONNECTREQUEST") this.connectionId = signal.connectionId
        const targets = this.remoteIds ?? [String(signal.serverNetworkId ?? this.serverNetworkId)]
        for (const toPlayerId of targets) {
            const uuidv4 = v4()

            this.ws.send(JSONBigInt.stringify({
                params: {
                    toPlayerId,
                    messageId: uuidv4,
                    message: JSONBigInt.stringify({
                        params: {
                            netherNetId: String(signal.networkId),
                            message: signal.toString(),
                        },
                        jsonrpc: "2.0",
                        method: "Signaling_WebRtc_v1_0",
                    })
                },
                jsonrpc: "2.0",
                method: "Signaling_SendClientMessage_v1_0",
                id: uuidv4
            }))
        }
    }

    sendDeliveryNotification(toPlayerId, messageId) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return

        const uuidv4 = v4()
        const message = JSONBigInt.stringify({
            params: {
                toPlayerId,
                messageId: uuidv4,
                message: JSONBigInt.stringify({
                    params: {
                        messageId
                    },
                    jsonrpc: "2.0",
                    method: "Signaling_DeliveryNotification_V1_0"
                })
            },
            jsonrpc: "2.0",
            method: "Signaling_SendClientMessage_v1_0",
            id: uuidv4
        })

        this.ws.send(message)
    }
}

module.exports = { NethernetJSONRPC }