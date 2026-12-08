// Shared shapes for content and leads. The server's Mongoose models mirror these.
export type ServiceItem = { title: string; text: string; art: string; icons: string[] }
export type PlanItem = { name: string; for: string; price: number; art: string; items: string[]; featured?: boolean }
export type JobItem = { name: string; price: number; unit: string }
export type FaqItem = { q: string; a: string }
export type StepItem = { when: string; title: string; text: string; art: string; alt: string }
export type Niche = {
  key: string; chip: string; title: string; photo: string; alt: string
  handle: string; caption: string; message: string; result: string; line: string
}
export type Content = { services: ServiceItem[]; plans: PlanItem[]; jobs: JobItem[]; faqs: FaqItem[]; niches: Niche[] }
export type LeadInput = { name: string; contact: string; business: string; plan?: string; message?: string }
