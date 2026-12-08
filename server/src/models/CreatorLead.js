import mongoose from 'mongoose'

// A creator's call request from the booking form ("I'm a creator").
const creatorLeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    page: { type: String, required: true, trim: true, maxlength: 200 }, // Instagram or YouTube handle or link
    followers: { type: Number, required: true, min: 1 },
    help: { type: String, trim: true, maxlength: 120, default: 'Not sure yet' },
    event: { type: String, trim: true, maxlength: 80, default: '' }, // Event slug, if they came from one
    status: { type: String, enum: ['new', 'contacted', 'signed', 'declined'], default: 'new', index: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: true },
)

export const CreatorLead = mongoose.model('CreatorLead', creatorLeadSchema)
