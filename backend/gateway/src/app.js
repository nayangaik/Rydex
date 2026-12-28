import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { setupProxy } from './proxy.js'
import healthRoutes from './routes/health.routes.js'

function getTrustProxyHops() {
  const configuredHops = process.env.TRUST_PROXY_HOPS
  if (configuredHops === undefined || configuredHops.trim() === '') return 0

  const hops = Number(configuredHops)
  if (!Number.isSafeInteger(hops) || hops < 0) {
    throw new Error('TRUST_PROXY_HOPS must be a non-negative integer')
  }
  return hops
}

export function createApp() {
  const app = express()
  const trustProxyHops = getTrustProxyHops()
  app.set('trust proxy', trustProxyHops)
  if (trustProxyHops === 0) {
    app.use((req, _res, next) => {
      delete req.headers['x-forwarded-for']
      delete req.headers['x-forwarded-proto']
      delete req.headers['x-forwarded-host']
      next()
    })
  }

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  app.disable('x-powered-by')
  app.use(cors({ origin: allowedOrigins, credentials: true }))

  // Keep the proxy before body parsers so upstream request bodies remain streamable.
  app.use('/api/auth', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests. Please try again in 15 minutes.' },
  }))

  app.use('/api', healthRoutes)
  setupProxy(app)
  app.use((_req, res) => res.status(404).json({ message: 'Route not found on gateway' }))

  return app
}
