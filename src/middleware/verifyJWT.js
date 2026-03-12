// LAB 2 - JWT-mellanvara
// Kontrollerar ett giltigt JWT-token i Authorization-headern.
// Förväntat format:  Authorization: Bearer <token>

import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'my-jwt-secret'

export const verifyJWT = (req, res, next) => {
  const authHeader = req.headers['authorization']

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ status: 401, message: 'Authorization-header saknas eller är ogiltig' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(403).json({ status: 403, message: 'Token är ogiltigt eller har löpt ut' })
  }
}
