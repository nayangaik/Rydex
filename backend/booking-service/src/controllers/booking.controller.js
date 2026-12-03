/**
 * booking-service — Create Booking Controller
 *
 * Demonstrates the correct cross-service data pattern:
 *   1. Read userId from gateway-stamped header (never re-parse JWT)
 *   2. Call auth-service /internal/users/:id via internalFetch to verify eligibility
 *   3. Create booking row with plain UUID scalar (no cross-schema Prisma relation)
 */

import prisma from '../lib/db.js'
import { getAuthUser } from '../../../shared/internal-client/index.js'

export async function createBooking(req, res) {
  // ── 1. User identity comes from the gateway (already JWT-verified) ──────
  const userId = req.headers['x-user-id']
  if (!userId) return res.status(401).json({ success: false, message: 'Missing user context.' })

  const { vendorId, vehicleId, fare, pickupAddress, dropAddress, pickupLocation, dropLocation } = req.body

  if (!vendorId || !vehicleId || fare == null) {
    return res.status(400).json({ success: false, message: 'vendorId, vehicleId, and fare are required.' })
  }

  // ── 2. Verify user eligibility via auth-service internal endpoint ────────
  // This is the ONLY way to get user data across schema boundaries — HTTP, not SQL JOIN
  let authUser
  try {
    authUser = await getAuthUser(userId, {
      'x-user-id':            req.headers['x-user-id'],
      'x-user-role':          req.headers['x-user-role'],
      'x-gateway-request-id': req.headers['x-gateway-request-id'],
    })
  } catch (error) {
    console.error('[booking-service] auth-service lookup failed:', error)
    return res.status(503).json({ success: false, message: 'Could not verify user. Please try again.' })
  }

  if (!authUser) {
    return res.status(404).json({ success: false, message: 'User not found.' })
  }
  if (!authUser.isVerified || authUser.accountStatus !== 'ACTIVE') {
    return res.status(403).json({ success: false, message: 'Account is not eligible to create bookings.' })
  }

  // ── 3. Create booking — userId/vendorId/vehicleId are plain UUID scalars ─
  // NEVER cross schema boundaries with Prisma @relation
  try {
    const booking = await prisma.booking.create({
      data: {
        userId,         // plain String UUID — no Prisma relation
        vendorId,       // plain String UUID — no Prisma relation
        vehicleId,      // plain String UUID — no Prisma relation
        fare,
        pickupAddress:  pickupAddress  || '',
        dropAddress:    dropAddress    || '',
        pickupLocation: pickupLocation || undefined,
        dropLocation:   dropLocation   || undefined,
      },
    })

    return res.status(201).json({ success: true, booking })
  } catch (error) {
    console.error('[booking-service] createBooking failed:', error)
    return res.status(500).json({ success: false, message: 'Could not create booking.' })
  }
}
