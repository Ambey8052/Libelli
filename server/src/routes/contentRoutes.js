import { Router } from 'express'
import { getContent, getPlans } from '../controllers/contentController.js'

const router = Router()
router.get('/', getContent)
router.get('/plans', getPlans)

export default router
