import { timingSafeEqual } from 'node:crypto'
import { env } from '../config/env.js'
import { HttpError } from '../utils/asyncHandler.js'

// Reading leads needs the ADMIN_KEY in an x-admin-key header.
export function requireAdmin(req, _res, next) {
  const got = Buffer.from(String(req.get('x-admin-key') ?? ''))
  const want = Buffer.from(env.adminKey)
  if (!env.adminKey || got.length !== want.length || !timingSafeEqual(got, want)) return next(new HttpError(401, 'Not allowed.'))
  next()
}
