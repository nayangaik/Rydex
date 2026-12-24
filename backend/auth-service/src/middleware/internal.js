import { timingSafeEqual } from 'node:crypto'

export function requireInternalActor(req, res, next) {
  
  const expected = process.env.INTERNAL_SERVICE_TOKEN
  const supplied = req.get('x-internal-service-token')

  if (!expected) {
    console.error('[auth-service] INTERNAL_SERVICE_TOKEN is not configured')
    return res.status(503).json({ success: false, message: 'Authentication is temporarily unavailable.' })
  }

  if (typeof supplied !== 'string') {
    return res.status(401).json({ success: false, message: 'Unauthorized service request.' })
  }

  const suppliedBytes = Buffer.from(supplied)
  const expectedBytes = Buffer.from(expected)
  if (suppliedBytes.length !== expectedBytes.length || !timingSafeEqual(suppliedBytes, expectedBytes)) {
    return res.status(401).json({ success: false, message: 'Unauthorized service request.' })
  }

  const userId = req.get('x-user-id')
  const sessionId = req.get('x-session-id')
  const role = req.get('x-user-role')
  if (!userId || !sessionId || !role) {
    return res.status(401).json({ success: false, message: 'Authenticated session details are required.' })
  }

  req.actor = { userId, sessionId, role }
  return next()
}
