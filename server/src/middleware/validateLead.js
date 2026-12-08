import { HttpError } from '../utils/asyncHandler.js'

const clean = v => (typeof v === 'string' ? v.trim() : '')

// Same rules and messages as the form in the client, so errors land under the right field.
export function validateLead(req, _res, next) {
  const b = req.body ?? {}
  const lead = {
    name: clean(b.name),
    contact: clean(b.contact),
    business: clean(b.business),
    plan: clean(b.plan) || 'Not sure yet',
    message: clean(b.message).slice(0, 2000),
  }
  const fields = {}
  if (!lead.name) fields.name = 'Write your name so we know who to ask for.'
  const digits = lead.contact.replace(/\D/g, '')
  if (!lead.contact || !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.contact) || digits.length >= 8)) fields.contact = 'Write an email address or a WhatsApp number.'
  if (!lead.business) fields.business = 'Choose the kind of business, or Something else.'
  if (Object.keys(fields).length) return next(new HttpError(422, 'Please check the form.', fields))
  // honeypot: bots fill hidden fields
  if (clean(b.website)) return next(new HttpError(400, 'Rejected.'))
  req.lead = lead
  next()
}
