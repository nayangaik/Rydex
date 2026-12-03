import { createProxyMiddleware } from 'http-proxy-middleware'

export function setupProxy(app) {
  const timeoutMs = Number(process.env.PROXY_TIMEOUT_MS || 30_000)
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1) {
    throw new Error('PROXY_TIMEOUT_MS must be a positive integer')
  }

  const routes = [
    ['/api/auth', process.env.AUTH_SERVICE_URL || 'http://localhost:5001', 'Auth service'],
    ['/api/users', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service'],
    ['/api/admin/users', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service'],
    ['/api/admin/dashboard', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service'],
    ['/api/admin/earnings', process.env.USER_SERVICE_URL || 'http://localhost:5002', 'User service'],
    ['/api/partner', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service'],
    ['/api/admin/vendors', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service'],
    ['/api/admin/vehicles', process.env.VENDOR_SERVICE_URL || 'http://localhost:5003', 'Vendor service'],
  ]

  for (const [path, target, serviceName] of routes) {
    app.use(createProxyMiddleware({
      target,
      changeOrigin: true,
      pathFilter: path,
      proxyTimeout: timeoutMs,
      timeout: timeoutMs,
      on: {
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
