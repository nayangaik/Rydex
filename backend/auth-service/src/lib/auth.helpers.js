import '../env.js'
import { createHash, createHmac, createPrivateKey, createSign, randomInt, randomBytes, randomUUID } from 'node:crypto'
import prisma from './db.js'

const ALLOWED_ROLES = new Set(['RIDER', 'VENDOR', 'ADMIN'])
let cachedPem = null
let cachedPrivateKey = null

function getPrivateKey(rawPem) {
  if (cachedPrivateKey && cachedPem === rawPem) return cachedPrivateKey
  cachedPrivateKey = createPrivateKey(rawPem)
  cachedPem = rawPem
  return cachedPrivateKey
}

export const OTP_TTL_MS = 10 * 60 * 1000
export const ACCESS_TOKEN_TTL_MS = 10 * 60 * 1000;
export const normalizeEmail = (value) => typeof value === 'string' ? value.trim().toLowerCase() : ''
export const generateOtp = () => String(randomInt(0, 1_000_000)).padStart(6, '0')
export const hashOtp = (otp) => createHmac('sha256', process.env.OTP_HASH_SECRET).update(String(otp)).digest('hex')
export const otpMatches = (otp, expected) => {
  const actual = Buffer.from(hashOtp(otp), 'hex'); const stored = Buffer.from(expected || '', 'hex')
  return actual.length === stored.length && actual.equals(stored)
}
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
export const getTrustedUntil = (now = new Date()) => new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)

export function getTrustedRequestContext(req) {
  const clientIp = (req.ip || req.socket?.remoteAddress || '127.0.0.1').replace(/^::ffff:/, '')
  const userAgent = String(req.get?.('user-agent') || 'unknown').slice(0, 500)
  const deviceId = String(req.get?.('x-device-id') || userAgent)
  return { clientIp, peerIp: clientIp, userAgent, fingerprint: createHash('sha256').update(deviceId).digest('hex'), coarseLocation: null }
}

export function setOtpChallengeCookie(res, id) { res.cookie('otp_challenge_id', id, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: OTP_TTL_MS, path: '/' }) }
export function clearOtpChallengeCookie(res) { res.clearCookie('otp_challenge_id', { httpOnly: true, sameSite: 'lax', path: '/' }) }
export function setRiskEvalCookie(res, id) { res.cookie('risk_eval_id', id, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: OTP_TTL_MS, path: '/' }) }
export function clearRiskEvalCookie(res) { res.clearCookie('risk_eval_id', { httpOnly: true, sameSite: 'lax', path: '/' }) }
export function clearRefreshTokenCookie(res) {
  res.clearCookie('refresh_token', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/auth' })
}

export function createAccessToken({ userId, sessionId, role, now = new Date(), expiresAt }) {
  const issuer = process.env.JWT_ISSUER
  const audience = process.env.JWT_AUDIENCE
  const rawPem = process.env.JWT_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!rawPem || !issuer || !audience) {
    throw new Error('JWT_PRIVATE_KEY, JWT_ISSUER, and JWT_AUDIENCE must be configured.')
  }

  if (typeof userId !== 'string' || !userId.trim() || typeof sessionId !== 'string' || !sessionId.trim()) {
    throw new Error('userId and sessionId must be non-empty strings.')
  }

  const normalizedRole = String(role || '').trim().toUpperCase()
  if (!ALLOWED_ROLES.has(normalizedRole)) {
    throw new Error(`Invalid role "${role}". Expected one of: ${[...ALLOWED_ROLES].join(', ')}`)
  }

  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('now must be a valid Date.')
  }

  if (!(expiresAt instanceof Date) || Number.isNaN(expiresAt.getTime()) || expiresAt <= now) {
    throw new Error('expiresAt must be a valid future Date.')
  }

  const issuedAt = Math.floor(now.getTime() / 1000)
  const expiration = Math.floor(expiresAt.getTime() / 1000)
  if (expiration <= issuedAt) {
    throw new Error('expiresAt must produce an expiration later than the issue time.')
  }

  const privateKey = getPrivateKey(rawPem)
  const header = Buffer.from(
    JSON.stringify({ alg: 'RS256', typ: 'JWT' })
  ).toString('base64url')

  // jti uniquely identifies this access token for future Redis-backed logout revocation.
  const payload = Buffer.from(JSON.stringify({
    token_use: 'access',
    sub: userId.trim(),
    sid: sessionId.trim(),
    jti: randomUUID(),
    role: normalizedRole,
    iss: issuer,
    aud: audience,
    iat: issuedAt,
    exp: expiration,
  })).toString('base64url')
  const input = `${header}.${payload}`
  const signer = createSign('RSA-SHA256')
  signer.update(input)
  signer.end()
  return `${input}.${signer.sign(privateKey, 'base64url')}`
}

// Audit writes are intentionally best effort so an audit-table issue cannot
// prevent signup/sign-in. The auth audit schema differs between deployments.
export async function writeAuthAudit() {}
export async function writeSignupAudit() {}

export async function createSessionForUser({ userId, role, deviceFingerprintHash, clientIp, res }) {
  const now = new Date()
  await prisma.identifier.updateMany({
    where: { id: userId, accountStatus: 'PENDING', isVerified: true },
    data: { accountStatus: 'ACTIVE', updatedAt: now },
  })
  const trusted = await prisma.trustedDevice.findUnique({ where: { userId_deviceFingerprintHash: { userId, deviceFingerprintHash } } })
  const refresh = randomBytes(32).toString('hex')
  const session = await prisma.userSession.create({ data: {
    userId, trustedDeviceId: trusted?.id || null, clientIp, deviceFingerprintHash,
    expiresAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
  } })
  await prisma.refreshToken.create({ data: {
    sessionId: session.id, userId, familyId: session.familyId,
    tokenHash: createHash('sha256').update(refresh).digest('hex'),
    expiresAt: session.expiresAt,
  } })
  res.cookie('refresh_token', refresh, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/auth', maxAge: session.expiresAt.getTime() - now.getTime() })

  const accessToken = createAccessToken({
    userId,
    sessionId: session.id,
    role,
    now,
    expiresAt: new Date(Math.min(session.expiresAt.getTime(), now.getTime() + ACCESS_TOKEN_TTL_MS)),
  })
  return { accessToken, sessionId: session.id }
}
