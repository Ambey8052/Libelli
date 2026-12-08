import { Lead } from '../models/index.js'
import { HttpError } from '../utils/asyncHandler.js'

// POST /api/leads  (public: the booking form)
export async function createLead(req, res) {
  const lead = await Lead.create(req.lead)
  res.status(201).json({ ok: true, id: lead.id })
}

// GET /api/leads?status=new&page=1&limit=20  (admin)
export async function listLeads(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const filter = req.query.status ? { status: String(req.query.status) } : {}
  const [items, total] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Lead.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) })
}

// PATCH /api/leads/:id  { status }  (admin)
export async function updateLeadStatus(req, res) {
  const lead = await Lead.findByIdAndUpdate(req.params.id, { status: req.body?.status }, { new: true, runValidators: true })
  if (!lead) throw new HttpError(404, 'Lead not found.')
  res.json(lead)
}
