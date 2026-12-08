import mongoose from 'mongoose'

// A contest, collab event or promotion for creators, shown under Pricing > For creators.
const eventSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    kind: { type: String, enum: ['Contest', 'Collab event', 'Promotion'], required: true },
    title: { type: String, required: true, trim: true },
    benefit: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 }, // rupees; 0 means free
    priceNote: { type: String, trim: true, default: '' },
    icon: { type: String, enum: ['trophy', 'shop', 'studio', 'dub'], required: true }, // which 3D scene the card shows
    endsAt: { type: Date, default: null }, // hidden from the site after this
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const Event = mongoose.model('Event', eventSchema)
