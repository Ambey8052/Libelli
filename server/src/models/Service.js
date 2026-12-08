import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true },
    art: { type: String, required: true }, // which 3D scene / drawing the client shows
    icons: { type: [String], default: [] },
    featured: { type: Boolean, default: false }, // shown full width (creator management)
    badge: { type: String, trim: true },
    href: { type: String, trim: true },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const Service = mongoose.model('Service', serviceSchema)
