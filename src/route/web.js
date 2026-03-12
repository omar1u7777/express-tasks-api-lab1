// LAB 3 - Webbrutter
// Alla rutter som renderar HTML-sidor (inte JSON API).
//
// GET  /                    → startsida
// GET  /friday              → fredagssida (stöder ?date=YYYY-MM-DD)
// GET  /tasks               → lista alla uppgifter
// GET  /tasks/new           → formulär för att skapa uppgift
// POST /tasks               → spara ny uppgift
// GET  /tasks/:id           → visa en uppgift
// GET  /tasks/:id/edit      → redigeringsformulär
// POST /tasks/:id/update    → spara uppdaterad uppgift
// POST /tasks/:id/delete    → ta bort uppgift

import express from 'express'
import { controller as web } from '../controllers/webController.js'

export const router = express.Router()

// Startsida
router.get('/', web.index)

// Fredagssida
router.get('/friday', web.friday)

// Uppgifter - lista och skapa
router.get('/tasks', web.index_tasks)
router.get('/tasks/new', web.newForm)
router.post('/tasks', web.create)

// Uppgifter - visa, redigera, uppdatera, ta bort (med id)
router.get('/tasks/:id', web.show)
router.get('/tasks/:id/edit', web.editForm)
router.post('/tasks/:id/update', web.update)
router.post('/tasks/:id/delete', web.destroy)
