import mysql from 'mysql2/promise'

class DatabaseService {
  constructor() {
    this.connection = null
  }

  async connect() {
    this.connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_SCHEMA,
    })
    console.log('Databas ansluten.')
  }

  async query(sql, params = []) {
    const [rows] = await this.connection.execute(sql, params)
    return rows
  }

  async closeConnection() {
    if (this.connection) {
      await this.connection.end()
      this.connection = null
      console.log('Databasanslutning stängd.')
    }
  }
}

export default new DatabaseService()
