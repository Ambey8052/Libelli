import { Event } from '../models/index.js'

export const eventPick = { _id: 0, __v: 0, createdAt: 0, updatedAt: 0, order: 0, active: 0, endsAt: 0 }
/** active events that have not ended */
export const liveEvents = () =>
  Event.find({ active: true, $or: [{ endsAt: null }, { endsAt: { $gt: new Date() } }] }, eventPick).sort({ order: 1 }).lean()

// GET /api/events
export async function listEvents(_req, res) {
  res.set('Cache-Control', 'public, max-age=300')
  res.json(await liveEvents())
}
