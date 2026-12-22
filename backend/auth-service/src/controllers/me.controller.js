import prisma from '../lib/db.js'

export async function getMe(req, res) {
  const { userId, sessionId } = req.actor

  try {
    const session = await prisma.userSession.findFirst({
      where: {
        id: sessionId,
        userId,
        isActive: true,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      select: {
        id: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isVerified: true,
            accountStatus: true,
            deletedAt: true,
          },
        },
      },
    })

    if (!session) {
      return res.status(401).json({ success: false, code: 'SESSION_INVALID', message: 'Session is no longer active.' })
    }

    const { user } = session
    if (!user.isVerified || user.deletedAt || !['ACTIVE', 'PENDING'].includes(user.accountStatus)) {
      return res.status(403).json({ success: false, code: 'ACCOUNT_UNAVAILABLE', message: 'This account cannot access the session.' })
    }

    return res.status(200).json({
      success: true,
      sessionId: session.id,
      user: {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    console.error('[auth-service] GET /api/auth/me failed:', error)
    return res.status(500).json({ success: false, message: 'Could not load the current user.' })
  }
}
