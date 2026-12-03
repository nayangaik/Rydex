/**
 * booking-service — Prisma DB client
 * Imports from the locally generated client (prisma/schema.prisma → output: ../src/generated/prisma)
 * DATABASE_URL must include ?schema=booking
 */

import { PrismaClient } from '../generated/prisma/index.js'

const globalForPrisma = globalThis
const prisma = globalForPrisma.rydexBookingPrisma ?? new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalForPrisma.rydexBookingPrisma = prisma

export default prisma
export { prisma }
