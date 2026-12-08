import app from './app.js'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'

try {
  await connectDB()
} catch (err) {
  // keep serving: the client falls back to its bundled content, only the form needs the database
  console.error(`MongoDB not reachable (${err.message}). The API runs without a database.`)
}
app.listen(env.port, () => console.log(`API on http://localhost:${env.port}/api`))
