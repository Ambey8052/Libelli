// Fills services, plans, jobs, FAQs and niches from content.json (the same copy the client bundles).
// Run: npm run seed     (replaces those collections; leads are never touched)
import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import { Service, Plan, Faq, Niche } from '../models/index.js'

const data = JSON.parse(await readFile(new URL('./content.json', import.meta.url), 'utf8'))
const ordered = list => list.map((x, order) => ({ ...x, order }))

await connectDB()
await Promise.all([Service.deleteMany({}), Plan.deleteMany({}), Faq.deleteMany({}), Niche.deleteMany({})])
await Service.insertMany(ordered(data.services))
await Plan.insertMany([...ordered(data.plans).map(p => ({ ...p, kind: 'monthly' })), ...ordered(data.jobs).map(j => ({ ...j, kind: 'job' }))])
await Faq.insertMany(ordered(data.faqs))
await Niche.insertMany(ordered(data.niches))
console.log(`Seeded ${data.services.length} services, ${data.plans.length} plans, ${data.jobs.length} jobs, ${data.faqs.length} FAQs, ${data.niches.length} niches.`)
await mongoose.disconnect()
