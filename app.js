import { app } from './src/express.js'
import databaseService from './src/service/DatabaseService.js'

// Anslut till databasen
await databaseService.connect()

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Servern körs på port ${PORT}`)
})
