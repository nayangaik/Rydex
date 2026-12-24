import 'dotenv/config'
import express from 'express'
import prisma from './lib/db.js'
import authRoutes          from './routes/auth.routes.js'
import passwordResetRoutes from './routes/passwordReset.routes.js'
import internalRoutes      from './routes/internal.routes.js'

const app = express()
app.disable('x-powered-by')
app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', service: 'auth-service' })
  } catch {
    res.status(503).json({ status: 'unavailable', service: 'auth-service' })
  }
})
app.use(express.json({ limit: '16kb' }))
app.use((req, _res, next) => {
  req.cookies = Object.fromEntries(String(req.headers.cookie || '').split(';').map((part) => {
    const separator = part.indexOf('=')
    return separator < 0 ? ['', ''] : [part.slice(0, separator).trim(), decodeURIComponent(part.slice(separator + 1).trim())]
  }).filter(([key]) => key))
  next()
})
app.use('/api/auth',    authRoutes)
app.use('/api/auth',    passwordResetRoutes)
// Internal routes — never exposed to public internet (NGINX blocks /internal/* from outside)
app.use('/internal',    internalRoutes)
app.use((_req, res) => res.status(404).json({ success: false, message: 'Auth route not found.' }))

const port = Number(process.env.PORT || 5001)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535')
const missingConfiguration = [
  'DATABASE_URL',
  'OTP_HASH_SECRET',
  'JWT_PRIVATE_KEY',
  'JWT_ISSUER',
  'JWT_AUDIENCE',
  'EMAIL',
].filter((name) => !process.env[name])
if (!(process.env.EMAIL_PASS || process.env.PASS)) missingConfiguration.push('EMAIL_PASS')
if (missingConfiguration.length) {
  throw new Error(`Missing required auth-service configuration: ${missingConfiguration.join(', ')}`)
}

const server = app.listen(port, process.env.HOST || '0.0.0.0', () => console.log(`[auth-service] listening on port ${port}`))
let shuttingDown = false
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
  if (shuttingDown) return
  shuttingDown = true
  server.close(() => prisma.$disconnect().finally(() => process.exit(0)))
})
