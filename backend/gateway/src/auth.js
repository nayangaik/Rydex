import 'dotenv/config'
import { createPublicKey, verify } from 'node:crypto'

const ALLOWED_ROLES = new Set(['RIDER', 'VENDOR', 'ADMIN'])
const MAX_ACCESS_TOKEN_LENGTH = 8192
let cachedPem = null
let cachedPublicKey = null

function getPublicKey(rawPem) {
  if (cachedPublicKey && cachedPem === rawPem) return cachedPublicKey
  cachedPublicKey = createPublicKey(rawPem)
  cachedPem = rawPem
  return cachedPublicKey
}

function unauthorized(res, code, message) {
  return res.status(401).json({ success: false, code, message })
}

function decodeSegment(segment) {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) throw new Error('Malformed token segment')
  return JSON.parse(Buffer.from(segment, 'base64url').toString('utf8'))
}

export async function requireAccessToken(req, res, next) {
  const authorization = req.get('authorization') || ''
  const match = /^Bearer\s+(\S+)\s*$/i.exec(authorization)
  if (!match) return unauthorized(res, 'ACCESS_TOKEN_MISSING', 'A bearer access token is required.')
  if (match[1].length > MAX_ACCESS_TOKEN_LENGTH) {
    return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token is invalid.')
  }

  const publicKeyValue = process.env.JWT_PUBLIC_KEY?.replace(/\\n/g, '\n')

  if (!publicKeyValue || !process.env.JWT_ISSUER || !process.env.JWT_AUDIENCE || !process.env.INTERNAL_SERVICE_TOKEN) {
    console.error('[gateway] JWT validation and internal service token configuration are required')
    return res.status(503).json({ success: false, code: 'AUTH_VALIDATION_UNAVAILABLE', message: 'Authentication is temporarily unavailable.' })
  }

  let publicKey
  try {
    publicKey = getPublicKey(publicKeyValue)
  } catch (error) {
    console.error('[gateway] JWT_PUBLIC_KEY is invalid:', error)
    return res.status(503).json({ success: false, code: 'AUTH_VALIDATION_UNAVAILABLE', message: 'Authentication is temporarily unavailable.' })
  }

  try {
    const parts = match[1].split('.')
    if (parts.length !== 3) return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token is invalid.')
    const [encodedHeader, encodedPayload, encodedSignature] = parts
    const header = decodeSegment(encodedHeader)
    const payload = decodeSegment(encodedPayload)
    if (
      !header ||
      header.alg !== 'RS256' ||
      (header.typ !== undefined && header.typ !== 'JWT') ||
      !payload ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token is invalid.')
    }
    if (!/^[A-Za-z0-9_-]+$/.test(encodedSignature)) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token signature is invalid.')
    }

    const signingInput = Buffer.from(`${encodedHeader}.${encodedPayload}`)
    const signature = Buffer.from(encodedSignature, 'base64url')
    if (!signature.length || !verify('RSA-SHA256', signingInput, publicKey, signature)) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token signature is invalid.')
    }

    const now = Math.floor(Date.now() / 1000)
    if (!Number.isFinite(payload.exp) || payload.exp <= now) {
      return unauthorized(res, 'ACCESS_TOKEN_EXPIRED', 'Access token has expired.')
    }
    if (payload.nbf !== undefined && (!Number.isFinite(payload.nbf) || payload.nbf > now)) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token is not active.')
    }
    if (payload.iat !== undefined && (!Number.isFinite(payload.iat) || payload.iat > now + 60)) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token issue time is invalid.')
    }

    const audienceMatches = Array.isArray(payload.aud)
      ? payload.aud.includes(process.env.JWT_AUDIENCE)
      : payload.aud === process.env.JWT_AUDIENCE
    if (
      payload.iss !== process.env.JWT_ISSUER ||
      !audienceMatches ||
      (payload.token_use !== undefined && payload.token_use !== 'access') ||
      typeof payload.sub !== 'string' || !payload.sub ||
      typeof payload.sid !== 'string' || !payload.sid ||
      typeof payload.jti !== 'string' || !payload.jti ||
      typeof payload.role !== 'string' || !ALLOWED_ROLES.has(payload.role)) {
      return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token has invalid claims.')
    }

    // TODO(redis): Once Redis is configured, reject tokens whose jti is revoked.
    // const revoked = await redis.exists(`revoked:${payload.jti}`)
    // if (revoked) return unauthorized(res, 'ACCESS_TOKEN_REVOKED', 'Access token has been revoked.')
    // Logout should store the jti with an EX TTL of Math.max(1, payload.exp - now).

    req.actor = { userId: payload.sub, sessionId: payload.sid, role: payload.role }
    return next()
  } catch {
    return unauthorized(res, 'ACCESS_TOKEN_INVALID', 'Access token is invalid.')
  }
}
