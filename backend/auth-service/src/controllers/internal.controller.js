/**
 * auth-service — Internal User Eligibility Endpoint
 * Route: GET /internal/users/:id
 * Guard: verifyInternalRequest (x-internal-service-secret)
 *
 * Returns ONLY safe, public eligibility fields.
 * NEVER returns: password, otpHash, tokenHash, RS256 keys, or session data.
 */

import prisma from '../lib/db.js'

export async function getInternalUser(req, res) {
  const { id } = req.params
  // Basic UUID format guard
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return res.status(400).json({ success: false, message: 'Invalid user ID format.' })
  }

  try {
    const user = await prisma.identifier.findUnique({
      where: { id },
      select: {
        id:            true,
        name:          true,
        email:         true,
        role:          true,
        isVerified:    true,
        accountStatus: true,
        deletedAt:     true,
        // Explicit exclusions — never leak these:
        // password:   false  (implicit — not in select)
        // sessions:   false
        // refreshTokens: false
        // otpChallenges: false
      },
    })

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' })
    }

    return res.status(200).json({ success: true, user })
  } catch (error) {
    console.error('[auth-service] GET /internal/users/:id failed:', error)
    return res.status(500).json({ success: false, message: 'Internal error.' })
  }
}
