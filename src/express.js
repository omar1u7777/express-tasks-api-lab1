import express from 'express'
import logger from 'morgan'
import helmet from 'helmet'         // LAB 2
import session from 'express-session' // LAB 3
import flash from 'connect-flash'     // LAB 3
import { router } from './route/index.js'
import { errorHandler } from './middleware/errorHandler.js'

export const app = express()

// LAB 2 - Säkerhet: Helmet lägger till säkra HTTP-headers
// LAB 3 - Vi stänger av contentSecurityPolicy så att EJS-sidor kan ladda CSS/JS fritt i utvecklingsläge
app.use(helmet({ contentSecurityPolicy: false }))

// LAB 2 - Säkerhet: Dölj att servern drivs av Express
app.disable('x-powered-by')

// Använd morgan-loggern; hoppa över utskrift under tester
app.use(logger('dev', {
  immediate: true,
  skip: () => process.env.NODE_ENV === 'test'
}))

app.use(express.json())

// LAB 3 - Tolka formulärdata från HTML-formulär (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: false }))

// LAB 3 - Sätt EJS som templatemotor, vyer finns i /views-mappen
app.set('view engine', 'ejs')

// LAB 3 - Session: krävs för flashmeddelanden
app.use(session({
  secret: process.env.SESSION_SECRET || 'my-session-secret',
  resave: false,
  saveUninitialized: false
}))

// LAB 3 - Flashmeddelanden (sparas i sessionen, visas en gång)
app.use(flash())

// LAB 3 - Gör flashmeddelanden tillgängliga i alla EJS-vyer automatiskt
app.use((req, res, next) => {
  res.locals.success = req.flash('success')
  res.locals.error = req.flash('error')
  next()
})

app.use('/', router)

// Felhanterare
app.use(errorHandler.notFoundDefault)
app.use(errorHandler.errorDefault)
