/**
 * auth-service — Prisma DB client
 * Imports from locally generated client:
 *   prisma/schema.prisma → output: ../src/generated/prisma
 * DATABASE_URL must include ?schema=auth
 * Run:  npx prisma generate --schema prisma/schema.prisma
 */

import 'dotenv/config'
import { PrismaClient } from '../generated/prisma/index.js'

const globalForPrisma = globalThis
const prisma = globalForPrisma.rydexAuthPrisma ?? new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalForPrisma.rydexAuthPrisma = prisma

export default prisma
export { prisma }
