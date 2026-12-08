import { Router } from 'express'
import mongoose from 'mongoose'
import leadRoutes from './leadRoutes.js'
import contentRoutes from './contentRoutes.js'
import { requireDb } from '../middleware/requireDb.js'

const router = Router()
router.get('/health', (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'up' : 'down' }))
router.use('/leads', requireDb, leadRoutes)
router.use('/content', requireDb, contentRoutes)

export default router
