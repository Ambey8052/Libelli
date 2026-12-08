import { isProd } from '../config/env.js'

export function notFound(req, res) {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` })
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err.name === 'ValidationError') {
    const fields = Object.fromEntries(Object.entries(err.errors).map(([k, e]) => [k, e.message]))
    return res.status(422).json({ message: 'Please check the form.', fields })
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid id.' })
  const status = err.status ?? 500
  if (status >= 500) console.error(err)
  res.status(status).json({ message: status >= 500 && isProd ? 'Something went wrong.' : err.message, ...(err.fields && { fields: err.fields }) })
}
