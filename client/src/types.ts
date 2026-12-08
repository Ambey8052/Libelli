// Shared shapes for content and leads. The server's Mongoose models mirror these.
export type ServiceItem = { title: string; text: string; art: string; icons: string[]; featured?: boolean; href?: string; badge?: string }
/** a creator management service; model says how it is paid for */
export type CreatorService = { key: string; title: string; text: string; model: string; icon: string }
/** a live contest, promotion or collab event (server: Event model) */
export type LiveEvent = { slug: string; kind: 'Contest' | 'Collab event' | 'Promotion'; title: string; benefit: string; price: number; priceNote: string; icon: 'trophy' | 'shop' | 'studio' | 'dub' }
export type PlanItem = { name: string; for: string; price: number; art: string; items: string[]; featured?: boolean }
export type JobItem = { name: string; price: number; unit: string }
export type FaqItem = { q: string; a: string }
export type StepItem = { when: string; title: string; text: string; art: string; alt: string }
export type Niche = {
  key: string; chip: string; title: string; photo: string; alt: string
  handle: string; caption: string; message: string; result: string; line: string
}
export type Content = { services: ServiceItem[]; plans: PlanItem[]; jobs: JobItem[]; faqs: FaqItem[]; niches: Niche[]; creatorServices: CreatorService[]; events: LiveEvent[] }
/** website is the honeypot: people leave it empty */
export type LeadInput = { name: string; contact: string; business: string; plan?: string; message?: string; website?: string }
export type CreatorLeadInput = { name: string; email: string; page: string; followers: number; help?: string; event?: string; website?: string }
