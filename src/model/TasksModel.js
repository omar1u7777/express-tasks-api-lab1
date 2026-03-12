import databaseService from '../service/DatabaseService.js'

class TasksModel {
  // hämta alla uppgifter
  async getAllTasks () {
    const rows = await databaseService.query('SELECT * FROM task')
    return rows.map(r => this.fixBool(r))
  }

  // hämta en uppgift med id
  async getTaskById (id) {
    const rows = await databaseService.query(
      'SELECT * FROM task WHERE id = ?', [id]
    )
    return rows.length > 0 ? this.fixBool(rows[0]) : null
  }

  // lägg till en ny uppgift
  async createTask (title, completed) {
    return await databaseService.query(
      'INSERT INTO task (title, completed) VALUES (?, ?)',
      [title, completed ? 1 : 0]
    )
  }

  // uppdatera titel och/eller status
  async updateTask (id, title, completed) {
    return await databaseService.query(
      'UPDATE task SET title = ?, completed = ? WHERE id = ?',
      [title, completed ? 1 : 0, id]
    )
  }

  // ta bort en uppgift
  async deleteTask (id) {
    return await databaseService.query(
      'DELETE FROM task WHERE id = ?', [id]
    )
  }

  // MariaDB lagrar completed som 0/1, konvertera till true/false
  fixBool (row) {
    return { ...row, completed: row.completed === 1 }
  }
}

export default new TasksModel()
