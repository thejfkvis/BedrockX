const { EventEmitter } = require('node:events')
const { verifyServerIdentityAssertion } = require('./identity')
class BDSSignaling extends EventEmitter {
  constructor({ baseUrl, verifyServerIdentity = true, timeout = 10000 } = {}) {
    super()
    this.baseUrl = String(baseUrl).replace(/\/+$/, '')
    this.verifyServerIdentity = verifyServerIdentity
    this.timeout = timeout
    this.serverInfo = null
  }
  async connect() {
    const response = await fetch(`${this.baseUrl}/v1/join`, {
      method: 'GET',
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(this.timeout)
    })
    const body = await response.text()
    if (!response.ok) throw new Error(`BDS NetherNet discovery failed: HTTP ${response.status} ${body.slice(0, 300)}`)
    try {
      this.serverInfo = JSON.parse(body)
    } catch {
      throw new Error('BDS /v1/join returned invalid JSON')
    }
    return this.serverInfo
  }
  async write(signal) {
    if (signal.type !== 'CONNECTREQUEST') return
    const url = `${this.baseUrl}/v1/join/${encodeURIComponent(String(signal.networkId))}`
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/sdp', accept: 'application/sdp' },
      body: String(signal.data),
      signal: AbortSignal.timeout(this.timeout)
    })
    const answer = await response.text()
    if (!response.ok) throw new Error(`BDS NetherNet SDP exchange failed: HTTP ${response.status} ${answer.slice(0, 500)}`)
    if (!answer.includes('a=fingerprint:')) throw new Error('BDS SDP answer has no DTLS fingerprint')
    if (this.verifyServerIdentity) verifyServerIdentityAssertion(answer)
    this.emit('signal', {
      type: 'CONNECTRESPONSE',
      connectionId: signal.connectionId,
      networkId: signal.networkId,
      serverNetworkId: signal.serverNetworkId,
      data: answer
    })
    return answer
  }
  destroy() {
    this.removeAllListeners()
  }
}
module.exports = { BDSSignaling }