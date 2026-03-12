// ============================================================
// LAB 2 - Auth-rutter
//
// POST /api/v1/login        → inloggning, hämta ett JWT-token
// GET  /api/v1/protected    → skyddad med API-nyckel
// GET  /api/v1/secret       → skyddad med JWT
// ============================================================

import express from 'express'
import { controller as authController } from '../controllers/authController.js'
import { verifyAPIKey } from '../middleware/verifyAPIKey.js'
import { verifyJWT } from '../middleware/verifyJWT.js'

export const router = express.Router()

// LAB 2 - Inloggningsrutt: returnerar ett JWT-token vid giltiga uppgifter
router.post('/login', authController.login)

// LAB 2 - Skyddad med API-nyckel (query: ?apikey=... eller header: x-api-key)
router.get('/protected', verifyAPIKey, (req, res) => {
  res.json({ message: 'Åtkomst beviljad! Din API-nyckel är giltig.' })
})

// LAB 2 - Skyddad med JWT (header: Authorization: Bearer <token>)
router.get('/secret', verifyJWT, (req, res) => {
  res.json({ message: `Välkommen ${req.user.username}! Ditt JWT är giltigt.` })
})
