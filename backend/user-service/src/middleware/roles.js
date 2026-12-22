export const adminOnly = (req, res, next) =>
  req.actor?.role === 'ADMIN'
    ? next()
    : res.status(403).json({ error: 'Admin access required' })
