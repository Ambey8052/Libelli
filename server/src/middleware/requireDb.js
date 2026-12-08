import mongoose from 'mongoose'

// Answer 503 straight away when MongoDB is not connected, instead of a driver error.
// The client then shows its bundled content, and the form tells the visitor to email instead.
export function requireDb(_req, res, next) {
  if (mongoose.connection.readyState === 1) return next()
  res.status(503).json({ message: 'The database is not connected. Please try again shortly.' })
}
