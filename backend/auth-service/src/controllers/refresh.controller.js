import 'dotenv/config'
import { createHash, randomBytes } from 'node:crypto'
import prisma from '../lib/db.js'
import { ACCESS_TOKEN_TTL_MS, clearRefreshTokenCookie, createAccessToken } from '../lib/auth.helpers.js'

const cookieOptions = (expiresAt) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
  expires: expiresAt,
})

function reject(res, code, message) {
  clearRefreshTokenCookie(res)
  return res.status(401).json({ success: false, code, message })
}

async function revokeFamilyAndSession(record, now, reason) {
  await prisma.$transaction(async (tx) => {
    await tx.refreshToken.updateMany({
      where: { familyId: record.familyId, isRevoked: false },
      data: { isRevoked: true, revokedAt: now },
    })
    await tx.userSession.updateMany({
      where: { id: record.sessionId, isActive: true },
      data: { isActive: false, revokedAt: now, revokeReason: reason },
    })
  })
}

export async function refresh(req, res) {
  
  const rawToken = req.cookies?.refresh_token
  if (!rawToken) return reject(res, 'REFRESH_TOKEN_MISSING', 'Refresh token is missing. Please sign in again.')

  const tokenHash = createHash('sha256').update(rawToken).digest('hex')

  try {
    const record = await prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { session: true, user: { select: { role: true } } },
    })
    if (!record) return reject(res, 'REFRESH_TOKEN_INVALID', 'Refresh token is invalid. Please sign in again.')

    const now = new Date()
    if (record.usedAt) {
      await revokeFamilyAndSession(record, now, 'REUSE_DETECTED')
      return reject(res, 'REFRESH_TOKEN_REUSE_DETECTED', 'Session security validation failed. Please sign in again.')
    }
    if (record.isRevoked || record.revokedAt) {
      return reject(res, 'REFRESH_TOKEN_REVOKED', 'Refresh token has been revoked. Please sign in again.')
    }
    if (record.expiresAt <= now || record.session.expiresAt <= now) {
      await revokeFamilyAndSession(record, now, 'ADMIN_OR_SECURITY_LOCK')
      return reject(res, 'REFRESH_TOKEN_EXPIRED', 'Refresh token has expired. Please sign in again.')
    }
    if (!record.session.isActive || record.session.revokedAt) {
      return reject(res, 'SESSION_REVOKED', 'Session is no longer active. Please sign in again.')
    }

    const replacement = randomBytes(32).toString('hex')
    const replacementHash = createHash('sha256').update(replacement).digest('hex')
    const rotation = await prisma.$transaction(async (tx) => {
      const [lockedSession] = await tx.$queryRaw`
        SELECT id, is_active, revoked_at, expires_at
        FROM user_sessions
        WHERE id = ${record.sessionId}::uuid AND user_id = ${record.userId}::uuid
        FOR UPDATE
      `
      const rotationTime = new Date()
      if (!lockedSession || !lockedSession.is_active || lockedSession.revoked_at || lockedSession.expires_at <= rotationTime) {
        return { status: 'session-invalid' }
      }

      const consumed = await tx.refreshToken.updateMany({
        where: {
          id: record.id,
          isRevoked: false,
          revokedAt: null,
          usedAt: null,
          expiresAt: { gt: rotationTime },
        },
        data: { usedAt: rotationTime },
      })
      if (consumed.count !== 1) return { status: 'token-not-rotated' }

      await tx.refreshToken.create({
        data: {
          sessionId: record.sessionId,
          userId: record.userId,
          familyId: record.familyId,
          tokenHash: replacementHash,
          parentTokenId: record.id,
          expiresAt: record.session.expiresAt,
        },
      })
      await tx.userSession.update({ where: { id: record.sessionId }, data: { lastActiveAt: rotationTime } })
      return { status: 'rotated' }
    })

    if (rotation.status === 'session-invalid') {
      return reject(res, 'SESSION_REVOKED', 'Session is no longer active. Please sign in again.')
    }
    if (rotation.status !== 'rotated') {
      const latest = await prisma.refreshToken.findUnique({ where: { id: record.id } })
      if (latest?.usedAt) {
        await revokeFamilyAndSession(record, now, 'REUSE_DETECTED')
        return reject(res, 'REFRESH_TOKEN_REUSE_DETECTED', 'Session security validation failed. Please sign in again.')
      }
      return reject(res, 'REFRESH_TOKEN_INVALID', 'Refresh token could not be rotated. Please sign in again.')
    }

    const accessToken = createAccessToken({
      userId: record.userId,
      sessionId: record.sessionId,
      role: record.user.role,
      now,
      expiresAt: new Date(Math.min(record.session.expiresAt.getTime(), now.getTime() + ACCESS_TOKEN_TTL_MS)),
    })
    res.cookie('refresh_token', replacement, cookieOptions(record.session.expiresAt))
    return res.status(200).json({ success: true, accessToken })
  } catch (error) {
    console.error('[auth-service] refresh token rotation failed:', error)
    return res.status(500).json({ success: false, code: 'REFRESH_FAILED', message: 'Could not refresh session. Please try again.' })
  }
}
