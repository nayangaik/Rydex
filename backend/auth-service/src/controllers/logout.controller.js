import prisma from '../lib/db.js'
import { clearRefreshTokenCookie } from '../lib/auth.helpers.js'

class LogoutRequestError extends Error {
  constructor(status, code, message) {
    super(message)
    this.status = status
    this.code = code
  }
}

export async function logout(req, res) {
  const { userId, sessionId } = req.actor || {}

  if (!userId || !sessionId) {
    clearRefreshTokenCookie(res)

    return res.status(401).json({
      success: false,
      code: 'ACCESS_TOKEN_MISSING',
      message: 'Authentication is required.',
    })
  }

  const now = new Date()

  try {
    await prisma.$transaction(async (tx) => {
      // Lock the authenticated session.
      const [session] = await tx.$queryRaw`
        SELECT id, user_id, family_id, is_active, revoked_at
        FROM auth.user_sessions
        WHERE id = ${sessionId}::uuid
          AND user_id = ${userId}::uuid
        FOR UPDATE
      `

      if (!session) {
        throw new LogoutRequestError(
          401,
          'SESSION_NOT_FOUND',
          'Session not found.'
        )
      }

      // Revoke the session if it is still active.
      if (session.is_active && !session.revoked_at) {
        await tx.userSession.updateMany({
          where: {
            id: sessionId,
            userId,
            isActive: true,
            revokedAt: null,
          },
          data: {
            isActive: false,
            revokedAt: now,
            revokeReason: 'USER_LOGOUT',
          },
        })
      }

      // Revoke every refresh token in this session's family,
      // including previously rotated tokens.
      await tx.refreshToken.updateMany({
        where: {
          sessionId,
          userId,
          familyId: session.family_id,
          isRevoked: false,
        },
        data: {
          isRevoked: true,
          revokedAt: now,
        },
      })
    })

    // Clear cookie only after successful database transaction.
    clearRefreshTokenCookie(res)

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    })

  } catch (error) {
    if (error instanceof LogoutRequestError) {
      clearRefreshTokenCookie(res)

      return res.status(error.status).json({
        success: false,
        code: error.code,
        message: error.message,
      })
    }

    // Preserve the cookie on unexpected database failures
    // so the client can retry logout.
    console.error('[auth-service] logout failed:', error)

    return res.status(500).json({
      success: false,
      code: 'LOGOUT_FAILED',
      message: 'Logout failed. Please try again.',
    })
  }
}