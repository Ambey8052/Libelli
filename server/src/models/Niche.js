import mongoose from 'mongoose'

// An industry Libelli markets to: drives the hero phone, the industry cards and the form's list.
const nicheSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    chip: { type: String, required: true },
    title: { type: String, required: true },
    photo: { type: String, required: true }, // file id in client/public/img
    alt: { type: String, required: true },
    handle: String,
    caption: String,
    message: String,
    result: String,
    line: String,
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const Niche = mongoose.model('Niche', nicheSchema)
