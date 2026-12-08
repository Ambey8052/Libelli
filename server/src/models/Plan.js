import mongoose from 'mongoose'

// Monthly packages (kind "monthly") and single jobs (kind "job") share one collection.
const planSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ['monthly', 'job'], required: true, index: true },
    name: { type: String, required: true, trim: true },
    for: { type: String, trim: true, default: '' },
    price: { type: Number, required: true, min: 0 }, // INR, before GST
    unit: { type: String, default: '' }, // jobs: "a month" or "" for one time
    art: { type: String, default: '' },
    items: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const Plan = mongoose.model('Plan', planSchema)
