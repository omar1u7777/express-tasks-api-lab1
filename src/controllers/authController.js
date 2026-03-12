// LAB 2 - Auth-kontroller
// Hanterar inloggning: validerar användarnamn/lösenord och returnerar ett JWT.
// Användaren "doe" med lösenordet "doe" (hashat med bcrypt).

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'my-jwt-secret'

// Hårdkodad användare - lösenordet "doe" hashat med bcrypt (10 salt-rundor)
const user = {
  username: 'doe',
  password: await bcrypt.hash('doe', 10)
}

export const controller = {}

controller.login = async (req, res, next) => {
  try {
    const { username, password } = req.body

    if (username !== user.username) {
      return res.status(401).json({ status: 401, message: 'Ogiltiga inloggningsuppgifter' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ status: 401, message: 'Ogiltiga inloggningsuppgifter' })
    }

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: '1h' })
    res.json({ token })
  } catch (err) {
    next(err)
  }
}
