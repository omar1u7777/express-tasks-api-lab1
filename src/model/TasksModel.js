import databaseService from '../service/DatabaseService.js'

class TasksModel {
  // get all tasks
  async getAllTasks () {
    const rows = await databaseService.query('SELECT * FROM task')
    return rows.map(r => this.fixBool(r))
  }

  // get one task by id
  async getTaskById (id) {
    const rows = await databaseService.query(
      'SELECT * FROM task WHERE id = ?', [id]
    )
    return rows.length > 0 ? this.fixBool(rows[0]) : null
  }

  // insert a new task
  async createTask (title, completed) {
    return await databaseService.query(
      'INSERT INTO task (title, completed) VALUES (?, ?)',
      [title, completed ? 1 : 0]
    )
  }

  // update title and/or completed
  async updateTask (id, title, completed) {
    return await databaseService.query(
      'UPDATE task SET title = ?, completed = ? WHERE id = ?',
      [title, completed ? 1 : 0, id]
    )
  }

  // delete a task
  async deleteTask (id) {
    return await databaseService.query(
      'DELETE FROM task WHERE id = ?', [id]
    )
  }

  // MariaDB stores completed as 0/1, convert to true/false
  fixBool (row) {
    return { ...row, completed: row.completed === 1 }
  }
}

export default new TasksModel()
