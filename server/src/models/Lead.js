import mongoose from 'mongoose'

// A strategy-call request from the booking form.
const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    contact: { type: String, required: true, trim: true, maxlength: 160 }, // email or WhatsApp number
    business: { type: String, required: true, trim: true, maxlength: 120 },
    plan: { type: String, trim: true, maxlength: 120, default: 'Not sure yet' },
    message: { type: String, trim: true, maxlength: 2000, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'won', 'lost'], default: 'new', index: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: true },
)

export const Lead = mongoose.model('Lead', leadSchema)
