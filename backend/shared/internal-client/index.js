import { timingSafeEqual } from 'node:crypto'

const HEADER_NAME = 'x-internal-service-secret'

/**
 * Express middleware for service-to-service endpoints.
 * The shared secret must be configured on both the caller and this service.
 */
export function verifyInternalRequest(req, res, next) {
  const expected = process.env.INTERNAL_SERVICE_SECRET

  if (!expected) {
    console.error('[internal-client] INTERNAL_SERVICE_SECRET is not configured')
    return res.status(503).json({
      success: false,
      message: 'Internal authentication is unavailable.',
    })
  }

  const supplied = req.get(HEADER_NAME)
  if (typeof supplied !== 'string') {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized internal request.',
    })
  }

  const suppliedBytes = Buffer.from(supplied)
  const expectedBytes = Buffer.from(expected)
  const matches = suppliedBytes.length === expectedBytes.length &&
    timingSafeEqual(suppliedBytes, expectedBytes)

  if (!matches) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized internal request.',
    })
  }

  return next()
}
