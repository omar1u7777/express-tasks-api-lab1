import tasksModel from '../model/TasksModel.js'

export const controller = {}

controller.getTasks = async (req, res, next) => {
  try {
    const tasks = await tasksModel.getAllTasks()
    res.json(tasks)
  } catch (err) {
    next(err)
  }
}

controller.getTaskById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Uppgift hittades inte' })
    }
    res.json(task)
  } catch (err) {
    next(err)
  }
}

controller.createTask = async (req, res, next) => {
  try {
    const { title, completed } = req.body
    if (!title) {
      return res.status(400).json({ status: 400, message: 'titel krävs' })
    }
    const result = await tasksModel.createTask(title, completed || false)
    const newTask = await tasksModel.getTaskById(result.insertId)
    res.status(201).json(newTask)
  } catch (err) {
    next(err)
  }
}

// PATCH - delvis uppdatering, behåll gamla värden för fält som inte skickas
controller.updateTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Uppgift hittades inte' })
    }
    const title = req.body.title !== undefined ? req.body.title : task.title
    const completed = req.body.completed !== undefined ? req.body.completed : task.completed
    await tasksModel.updateTask(id, title, completed)
    const updated = await tasksModel.getTaskById(id)
    res.json(updated)
  } catch (err) {
    next(err)
  }
}

// PUT - fullständig ersättning
controller.replaceTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Uppgift hittades inte' })
    }
    const { title, completed } = req.body
    if (title === undefined) {
      return res.status(400).json({ status: 400, message: 'titel krävs' })
    }
    await tasksModel.updateTask(id, title, completed || false)
    const updated = await tasksModel.getTaskById(id)
    res.json(updated)
  } catch (err) {
    next(err)
  }
}

controller.deleteTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Uppgift hittades inte' })
    }
    await tasksModel.deleteTask(id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}
