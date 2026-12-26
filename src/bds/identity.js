const crypto = require('node:crypto')

const IDP = { domain: 'https://authorization.franchise.minecraft-services.net/', protocol: 'default' }

const b64u = (value) => Buffer.from(value).toString('base64url')

const hashForJwt = (alg) => {
  switch (alg) {
    case "ES384":
      return "sha384"
    case "ES256":
      return "sha256"
    case "ES512":
      return "sha512"
    default:
      throw new Error(`Unsupported identity algorithm: ${alg}`)
  }
}

const readFingerprints = (sdp) => [...sdp.matchAll(/^a=fingerprint:([^\s]+)\s+([^\r\n]+)/gm)].map((m) => ({ algorithm: String(m[1]).toLowerCase(), digest: String(m[2]) }))

const publicKeyFromClaim = (cpk) => {
  if (typeof cpk === 'string') {
    const text = cpk.trim()

    if (text.startsWith('{')) {
      try {
        return crypto.createPublicKey({ key: JSON.parse(text), format: 'jwk' })
      } catch {}
    }

    return crypto.createPublicKey({ key: Buffer.from(text, 'base64'), format: 'der', type: 'spki' })
  }

  if (cpk && typeof cpk === 'object') return crypto.createPublicKey({ key: cpk, format: 'jwk' })

  throw new Error('Server identity JWT has no cpk')
}

function verifyServerIdentityAssertion(sdp) {
  const line = sdp.match(/^a=identity:([^\r\n]+)/m)?.[1]
  if (!line) throw new Error('SDP answer is missing the required a=identity line')

  let envelope
  let assertion
  try {
    envelope = JSON.parse(Buffer.from(line, 'base64').toString('utf8'))
    assertion = JSON.parse(envelope.assertion)
  } catch {
    throw new Error('Invalid a=identity assertion')
  }

  const token = String(assertion?.token || '')
  const fingerprintsJws = String(assertion?.fingerprints || '')
  if (!token || !fingerprintsJws) throw new Error('a=identity assertion is incomplete')

  const tokenParts = token.split('.')
  if (tokenParts.length !== 3) throw new Error('Invalid server identity JWT')

  let header
  let payload
  try {
    header = JSON.parse(Buffer.from(tokenParts[0], 'base64url').toString('utf8'))
    payload = JSON.parse(Buffer.from(tokenParts[1], 'base64url').toString('utf8'))
  } catch {
    throw new Error('Invalid server identity JWT JSON')
  }

  const publicKey = publicKeyFromClaim(payload.cpk)
  const jwtOk = crypto.verify(hashForJwt(header.alg), Buffer.from(`${tokenParts[0]}.${tokenParts[1]}`), { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(tokenParts[2], 'base64url'))

  if (!jwtOk) throw new Error('Server identity JWT signature verification failed')
  if (payload.exp != null && Number(payload.exp) < Math.floor(Date.now() / 1000)) throw new Error('Server identity JWT is expired')

  const parts = fingerprintsJws.split('.')
  if (parts.length !== 3 || parts[1] !== '') throw new Error('Fingerprint assertion is not a detached JWS')

  let jwsHeader
  try {
    jwsHeader = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'))
  } catch {
    throw new Error('Invalid fingerprint JWS header')
  }

  const canonical = JSON.stringify({ fingerprint: readFingerprints(sdp) })
  const fpOk = crypto.verify(hashForJwt(jwsHeader.alg), Buffer.from(`${parts[0]}.${b64u(canonical)}`), { key: publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(parts[2], 'base64url'))

  if (!fpOk) throw new Error('Fingerprint assertion verification failed')
}

function createServerIdentity(sdp, keyPair) {
  const now = Math.floor(Date.now() / 1000)
  const tokenHeader = b64u(JSON.stringify({ alg: 'ES384', typ: 'JWT' }))
  const tokenPayload = b64u(JSON.stringify({ cpk: keyPair.publicKey.export({ format: 'jwk' }), iat: now, nbf: now - 60, exp: now + 24 * 3600 }))
  
  const tokenSignature = crypto.sign(hashForJwt('ES384'), Buffer.from(`${tokenHeader}.${tokenPayload}`), { key: keyPair.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url')

  const jwsHeader = b64u(JSON.stringify({ alg: 'ES384' }))
  const canonical = JSON.stringify({ fingerprint: readFingerprints(sdp) })

  const fingerprintSignature = crypto.sign(hashForJwt('ES384'), Buffer.from(`${jwsHeader}.${b64u(canonical)}`), { key: keyPair.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url')
  const assertion = Buffer.from(JSON.stringify({
    assertion: JSON.stringify({ fingerprints: `${jwsHeader}..${fingerprintSignature}`, token: `${tokenHeader}.${tokenPayload}.${tokenSignature}` }),
    idp: IDP
  })).toString('base64')

  return sdp.replace(/^(a=fingerprint:[^\r\n]*)(\r?\n)/m, (_, line, eol) => `${line}${eol}a=identity:${assertion}${eol}`)
}

module.exports = { verifyServerIdentityAssertion, createServerIdentity, readFingerprints }