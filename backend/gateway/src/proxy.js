import 'dotenv/config'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { requireAccessToken } from './auth.js'

function matchesRoute(route, pathname) {
  return pathname === route || pathname.startsWith(`${route}/`)
}

export function setupProxy(app) {
  const timeoutMs = Number(process.env.PROXY_TIMEOUT_MS || 30_000)
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1) {
    throw new Error('PROXY_TIMEOUT_MS must be a positive integer')
  }

  const routes = [
    ['/api/auth/me', process.env.AUTH_SERVICE_URL || 'http://localhost:5001', 'Auth service', true],
    ['/api/auth/logout', process.env.AUTH_SERVICE_URL || 'http://localhost:5001', 'Auth service', true],
    ['/api/auth', process.env.AUTH_SERVICE_URL || 'http://localhost:5001', 'Auth service', false],
    ['/api/users', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service', true],
    ['/api/admin/users', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service', true],
    ['/api/admin/dashboard', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service', true],
    ['/api/admin/earnings', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service', true],
    ['/api/admin/bookings', process.env.ADMIN_SERVICE_URL || 'http://localhost:5005', 'Admin service', true],
    ['/api/partner', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service', true],
    ['/api/admin/vendors', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service', true],
    ['/api/admin/vehicles', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service', true],
  ]

  app.use((req, res, next) => {
    const protectedRoute = routes.some(([path, , , protectedRequest]) => protectedRequest &&
      matchesRoute(path, req.path))
    if (!protectedRoute) return next()
    return requireAccessToken(req, res, next)
  })

  for (const [path, target, serviceName, protectedRequest] of routes) {
    app.use(createProxyMiddleware({
      target,
      changeOrigin: true,
      pathFilter: (_pathname, req) => matchesRoute(path, req.path),
      proxyTimeout: timeoutMs,
      timeout: timeoutMs,
      on: {
        proxyReq: (proxyReq, req) => {
          // Replace client-supplied identity and forwarding headers with values resolved at the gateway.
          proxyReq.removeHeader('x-user-id')
          proxyReq.removeHeader('x-user-role')
          proxyReq.removeHeader('x-session-id')
          proxyReq.removeHeader('x-internal-service-token')
          proxyReq.removeHeader('x-forwarded-for')
          proxyReq.removeHeader('x-forwarded-proto')
          proxyReq.removeHeader('x-forwarded-host')
          proxyReq.setHeader('x-forwarded-for', req.ip)
          proxyReq.setHeader('x-forwarded-proto', req.protocol)
          proxyReq.setHeader('x-forwarded-host', req.hostname)
          if (protectedRequest && req.actor) {
            proxyReq.setHeader('x-user-id', req.actor.userId)
            proxyReq.setHeader('x-user-role', req.actor.role)
            proxyReq.setHeader('x-session-id', req.actor.sessionId)
            proxyReq.setHeader('x-internal-service-token', process.env.INTERNAL_SERVICE_TOKEN)
          }
        },
        error: (_error, _req, res) => {
          console.error(`[proxy:${serviceName}] upstream request failed`)
          if (!res.headersSent) {
            res.status(502).json({ message: `${serviceName} unavailable. Please try again.` })
          }
        },
      },
    }))
  }
}
