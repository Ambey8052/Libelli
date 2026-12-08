import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { createCreatorLead, listCreatorLeads, updateCreatorLeadStatus } from '../controllers/creatorController.js'
import { validateCreatorLead } from '../middleware/validateCreatorLead.js'
import { requireAdmin } from '../middleware/requireAdmin.js'

const router = Router()
const formLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many requests. Try again in a few minutes.' } })

router.post('/', formLimit, validateCreatorLead, createCreatorLead)
router.get('/', requireAdmin, listCreatorLeads)
router.patch('/:id', requireAdmin, updateCreatorLeadStatus)

export default router
