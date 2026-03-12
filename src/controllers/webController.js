// LAB 3 - Webbkontroller
// Hanterar alla webbsides-rutter (HTML-sidor med EJS-mallar).
// Dessa är separata från JSON API-rutterna (Lab 1).

import tasksModel from '../model/TasksModel.js'

export const controller = {}

// --- Startsida ------

controller.index = (req, res) => {
  res.render('index')
}

// ---- Fredagssida ------

controller.friday = (req, res) => {
  // Använd datumet från ?date= query-strängen, eller dagens datum
  const dateStr = req.query.date || new Date().toISOString().split('T')[0]
  const date = new Date(dateStr)

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const dayName = days[date.getDay()]
  const isFriday = date.getDay() === 5

  res.render('friday', { dateStr, dayName, isFriday })
}


// Visa alla uppgifter
controller.index_tasks = async (req, res, next) => {
  try {
    const tasks = await tasksModel.getAllTasks()
    res.render('tasks/index', { tasks })
  } catch (err) {
    next(err)
  }
}

// Visa en uppgift
controller.show = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      req.flash('error', 'Uppgift hittades inte')
      return res.redirect('/tasks')
    }
    res.render('tasks/show', { task })
  } catch (err) {
    next(err)
  }
}

// Visa formulär för att skapa
controller.newForm = (req, res) => {
  res.render('tasks/new')
}

// Hantera inskickning av formulär för att skapa
controller.create = async (req, res, next) => {
  try {
    const { title, completed } = req.body
    if (!title) {
      req.flash('error', 'Titel krävs')
      return res.redirect('/tasks/new')
    }
    await tasksModel.createTask(title, completed === 'true')
    req.flash('success', 'Uppgift skapad!')
    res.redirect('/tasks')
  } catch (err) {
    next(err)
  }
}

// Visa redigeringsformulär
controller.editForm = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      req.flash('error', 'Uppgift hittades inte')
      return res.redirect('/tasks')
    }
    res.render('tasks/edit', { task })
  } catch (err) {
    next(err)
  }
}

// Hantera inskickning av redigeringsformulär
controller.update = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      req.flash('error', 'Uppgift hittades inte')
      return res.redirect('/tasks')
    }
    const { title, completed } = req.body
    if (!title) {
      req.flash('error', 'Titel krävs')
      return res.redirect(`/tasks/${id}/edit`)
    }
    await tasksModel.updateTask(id, title, completed === 'true')
    req.flash('success', 'Uppgift uppdaterad!')
    res.redirect(`/tasks/${id}`)
  } catch (err) {
    next(err)
  }
}

// Hantera inskickning av raderingsformulär
controller.destroy = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      req.flash('error', 'Uppgift hittades inte')
      return res.redirect('/tasks')
    }
    await tasksModel.deleteTask(id)
    req.flash('success', 'Uppgift raderad!')
    res.redirect('/tasks')
  } catch (err) {
    next(err)
  }
}
