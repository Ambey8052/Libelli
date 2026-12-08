import mongoose from 'mongoose'

// One part of creator management (brand deals, editing, the tax desk...). model says how it is paid for.
const creatorServiceSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true }, // Commission, Revenue split 50/50, By the hour...
    icon: { type: String, required: true },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const CreatorService = mongoose.model('CreatorService', creatorServiceSchema)
