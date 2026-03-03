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
      return res.status(404).json({ status: 404, message: 'Task not found' })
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
      return res.status(400).json({ status: 400, message: 'title is required' })
    }
    const result = await tasksModel.createTask(title, completed || false)
    const newTask = await tasksModel.getTaskById(result.insertId)
    res.status(201).json(newTask)
  } catch (err) {
    next(err)
  }
}

// PATCH - partial update, keep old values for fields not sent
controller.updateTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Task not found' })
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

// PUT - full replace
controller.replaceTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const task = await tasksModel.getTaskById(id)
    if (!task) {
      return res.status(404).json({ status: 404, message: 'Task not found' })
    }
    const { title, completed } = req.body
    if (title === undefined) {
      return res.status(400).json({ status: 400, message: 'title is required' })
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
      return res.status(404).json({ status: 404, message: 'Task not found' })
    }
    await tasksModel.deleteTask(id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}
