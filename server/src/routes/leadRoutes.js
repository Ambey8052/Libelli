import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { createLead, listLeads, updateLeadStatus } from '../controllers/leadController.js'
import { validateLead } from '../middleware/validateLead.js'
import { requireAdmin } from '../middleware/requireAdmin.js'

const router = Router()
const formLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many requests. Try again in a few minutes.' } })

router.post('/', formLimit, validateLead, createLead)
router.get('/', requireAdmin, listLeads)
router.patch('/:id', requireAdmin, updateLeadStatus)

export default router
