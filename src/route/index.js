import express from 'express'
import { router as tasksRoute } from './tasks.js'
import { router as authRoute } from './auth.js'   // LAB 2
import { router as webRoute } from './web.js'     // LAB 3

export const router = express.Router()

router.use('/api/v1', tasksRoute)     // LAB 1  JSON API
router.use('/api/v1', authRoute)      // LAB 2  auth API
router.use('/', webRoute)             // LAB 3  webbsidor
