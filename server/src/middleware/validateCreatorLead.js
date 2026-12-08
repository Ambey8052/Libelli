import { HttpError } from '../utils/asyncHandler.js'

const clean = v => (typeof v === 'string' ? v.trim() : '')

// Same rules and messages as the creator form in the client, so errors land under the right field.
export function validateCreatorLead(req, _res, next) {
  const b = req.body ?? {}
  const lead = {
    name: clean(b.name).slice(0, 120),
    email: clean(b.email).slice(0, 160),
    page: clean(b.page).slice(0, 200),
    followers: Math.floor(Number(String(b.followers ?? '').replace(/[^\d.]/g, ''))),
    help: clean(b.help).slice(0, 120) || 'Not sure yet',
    event: clean(b.event).toLowerCase().slice(0, 80),
  }
  const fields = {}
  if (!lead.name) fields.name = 'Write your name so we know who to ask for.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) fields.email = 'Write an email address we can reply to.'
  if (!lead.page) fields.page = 'Write your Instagram or YouTube handle or link.'
  if (!Number.isFinite(lead.followers) || lead.followers < 1) fields.followers = 'Write your follower count as a number.'
  if (Object.keys(fields).length) return next(new HttpError(422, 'Please check the form.', fields))
  // honeypot: bots fill hidden fields
  if (clean(b.website)) return next(new HttpError(400, 'Rejected.'))
  req.creatorLead = lead
  next()
}
