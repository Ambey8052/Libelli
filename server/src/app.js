import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env, isProd } from './config/env.js'
import apiRoutes from './routes/index.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const app = express()
app.set('trust proxy', 1)
app.use(helmet({ contentSecurityPolicy: false })) // the client loads Google Fonts; set a CSP at the host when the domain is known
app.use(cors({ origin: env.clientOrigins }))
app.use(express.json({ limit: '20kb' }))
app.use(morgan(isProd ? 'combined' : 'dev'))

app.use('/api', apiRoutes)
app.use('/api', notFound)

// production: serve the built React client from the same server
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist')
if (isProd && existsSync(dist)) {
  app.use(express.static(dist, { maxAge: '7d', index: false }))
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

app.use(errorHandler)
export default app
