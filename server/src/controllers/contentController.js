import { Service, Plan, Faq, Niche, CreatorService } from '../models/index.js'
import { liveEvents } from './eventController.js'

const pick = { _id: 0, __v: 0, createdAt: 0, updatedAt: 0, order: 0, active: 0 }

// GET /api/content: everything the page renders from the database, in one request.
export async function getContent(_req, res) {
  const [services, plans, jobs, faqs, niches, creatorServices, events] = await Promise.all([
    Service.find({ active: true }, pick).sort({ order: 1 }).lean(),
    Plan.find({ active: true, kind: 'monthly' }, { ...pick, kind: 0, unit: 0 }).sort({ order: 1 }).lean(),
    Plan.find({ active: true, kind: 'job' }, { name: 1, price: 1, unit: 1, _id: 0 }).sort({ order: 1 }).lean(),
    Faq.find({ active: true }, pick).sort({ order: 1 }).lean(),
    Niche.find({ active: true }, pick).sort({ order: 1 }).lean(),
    CreatorService.find({ active: true }, pick).sort({ order: 1 }).lean(),
    liveEvents(),
  ])
  res.set('Cache-Control', 'public, max-age=300')
  res.json({ services, plans, jobs, faqs, niches, creatorServices, events })
}

// GET /api/content/plans?kind=monthly|job
export async function getPlans(req, res) {
  const filter = { active: true, ...(req.query.kind && { kind: String(req.query.kind) }) }
  res.json(await Plan.find(filter, pick).sort({ kind: 1, order: 1 }).lean())
}
