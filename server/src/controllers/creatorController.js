import { CreatorLead } from '../models/index.js'
import { HttpError } from '../utils/asyncHandler.js'

// POST /api/creators  (public: the booking form, "I'm a creator")
export async function createCreatorLead(req, res) {
  const lead = await CreatorLead.create(req.creatorLead)
  res.status(201).json({ ok: true, id: lead.id })
}

// GET /api/creators?status=new&page=1&limit=20  (admin)
export async function listCreatorLeads(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const filter = req.query.status ? { status: String(req.query.status) } : {}
  const [items, total] = await Promise.all([
    CreatorLead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    CreatorLead.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) })
}

// PATCH /api/creators/:id  { status }  (admin)
export async function updateCreatorLeadStatus(req, res) {
  const lead = await CreatorLead.findByIdAndUpdate(req.params.id, { status: req.body?.status }, { new: true, runValidators: true })
  if (!lead) throw new HttpError(404, 'Creator request not found.')
  res.json(lead)
}
