import type { Content, FaqItem, JobItem, Niche, PlanItem, ServiceItem, StepItem } from '@/types'

// All copy comes from the client brief and the existing Libelli page. Nothing invented.
// CONTACT: fill these in when the client sends them. Empty values hide their buttons.
export const CONTACT = {
  email: 'hello@libelli.example', // TODO client email
  whatsapp: '', // TODO digits only with country code, e.g. 91XXXXXXXXXX; empty hides WhatsApp buttons
  instagram: '', // TODO profile URL
  linkedin: '',
  upwork: '',
  fiverr: '',
}

export const img = (id: string, w: 500 | 960 = 960) => `./img/photo-${id}-${w}.jpg`

export const NICHES: Niche[] = [
  {
    key: 'dental', chip: 'Dental', title: 'Dental clinics and healthcare', photo: 'f133426064',
    alt: 'A dental chair with its lamp and monitor in a clean clinic room',
    handle: 'your.clinic', caption: 'Painless root canal in one visit? Here is how it works 🦷',
    message: 'Can I book a check-up for Tuesday?', result: 'Appointment request',
    line: 'Reels that explain a treatment and ads that fill the appointment book.',
  },
  {
    key: 'realestate', chip: 'Real estate', title: 'Real estate agents', photo: 'f189521339',
    alt: 'A single-storey house with a red tiled roof and a trimmed front garden',
    handle: 'your.realty', caption: 'Walk through this 3BHK with a garden, 10 minutes from the metro',
    message: 'Is this one still available? Can I visit Sunday?', result: 'Site visit lead',
    line: 'Listing videos and lead ads aimed at buyers in your area.',
  },
  {
    key: 'salon', chip: 'Salon', title: 'Salons and beauty studios', photo: 'f152759009',
    alt: 'A bright hair salon with leather styling chairs on a wooden floor',
    handle: 'your.salon', caption: 'Before and after: balayage for the wedding season ✨',
    message: 'Any slot on Saturday for hair colour?', result: 'Booking request',
    line: 'Before-and-after posts with a booking link on every reel.',
  },
  {
    key: 'coaching', chip: 'Coaching', title: 'Coaching institutes', photo: 'f195826256',
    alt: 'Rows of wooden desks under ceiling fans in a coaching classroom',
    handle: 'your.academy', caption: 'New batch starts on the 1st. Free demo class this Sunday',
    message: 'What are the fees for the evening batch?', result: 'Admission enquiry',
    line: 'Admission campaigns timed to the start of each new batch.',
  },
  {
    key: 'fashion', chip: 'Fashion', title: 'Fashion and D2C brands', photo: 'f35193947',
    alt: 'Dresses and tops on wooden hangers along a clothes rail',
    handle: 'your.label', caption: 'The summer drop is live. Cotton, breathable, sizes XS to XXL',
    message: 'Do you have the red one in M?', result: 'Order enquiry',
    line: 'Catalogue ads and retargeting for people who left a full cart.',
  },
  {
    key: 'restaurant', chip: 'Restaurant', title: 'Restaurants and cafes', photo: 'f91032253',
    alt: 'A cafe dining room with small tables, framed pictures and a chandelier',
    handle: 'your.cafe', caption: 'Weekday lunch thali, ₹249 till 3 pm. Tag who you are bringing',
    message: 'Table for 4 tonight at 8?', result: 'Table booking',
    line: 'Menu reels, offers for slow weekdays and your hours kept right on Google.',
  },
]

export const SERVICES: ServiceItem[] = [
  { title: 'Social media management', text: '12 to 20 posts a month, reels, captions, a content calendar and replies.', art: 'svc-social', icons: ['instagram', 'facebook'] },
  { title: 'Paid advertising', text: 'Lead, search and retargeting campaigns on Meta, Google and YouTube.', art: 'svc-ads', icons: ['meta', 'google-ads', 'youtube'] },
  { title: 'Branding and design', text: 'Logo, identity, banners, brochures, posters and sales decks.', art: 'svc-brand', icons: [] },
  { title: 'Websites and landing pages', text: 'Sites with lead forms, WhatsApp chat and upkeep after launch.', art: 'svc-web', icons: ['whatsapp'] },
  { title: 'Video and content', text: 'Reels, product videos and editing of footage you already have.', art: 'svc-video', icons: [] },
  { title: 'AI automation', text: 'Chatbots that answer and follow up new enquiries for you.', art: 'svc-ai', icons: [] },
]

export const STEPS: StepItem[] = [
  { when: 'Week one', title: 'The plan', text: 'A call about your business, your customers and your budget. You get a content calendar and an ad plan for the month.', art: 'step-plan', alt: 'Two cartoon people planning a month on a whiteboard calendar with sticky notes' },
  { when: 'Weeks two to four', title: 'The work', text: 'We design the posts, shoot and edit the reels, publish on schedule and run the ads from your own ad account.', art: 'step-make', alt: 'A cartoon person filming a reel on a camera next to a phone showing a play button' },
  { when: 'Month end', title: 'The report', text: 'Reach, enquiries and cost per lead in one report, with what we change next month.', art: 'step-measure', alt: 'A clipboard report with rising bars and a magnifying glass over more leads' },
]

export const PLANS: PlanItem[] = [
  { name: 'Social Media Starter', for: 'For a business starting out on Instagram', price: 5999, art: 'plan-starter', items: ['12 social media creatives', 'Captions and hashtags', 'Monthly content calendar', 'Basic performance report'] },
  { name: 'Business Growth', for: 'For businesses that want enquiries', price: 11999, art: 'plan-growth', featured: true, items: ['12 social media posts', '4 short-form reels', 'Social media management', 'Lead generation strategy', 'Monthly performance report'] },
  { name: 'Digital Growth Pro', for: 'For businesses ready to run ads every month', price: 19999, art: 'plan-pro', items: ['Social media management', '8 reels', 'A landing page', 'Meta Ads management', 'Lead tracking', 'Monthly optimisation'] },
]

export const JOBS: JobItem[] = [
  { name: '10 social media posts', price: 3000, unit: '' },
  { name: 'Landing page', price: 5000, unit: '' },
  { name: 'Business website', price: 12000, unit: '' },
  { name: 'Lead generation', price: 10000, unit: 'a month' },
]

export const FEES = [
  { label: 'Ads management', fee: 8000 },
  { label: 'Lead generation', fee: 10000 },
  { label: 'Digital Growth Pro', fee: 19999 },
]

export const USD = [
  ['Social media creatives', '$75 to $150'],
  ['Landing page', '$150 to $350'],
  ['Business website', '$300 to $800'],
  ['Social media management', '$200 to $400 a month'],
  ['Ads management', '$150 to $350 a month'],
]

export const FAQ: FaqItem[] = [
  { q: 'Who pays for the ads?', a: 'You do, straight to Meta or Google from your own ad account. Our fee covers planning, setup and running the campaigns.' },
  { q: 'What exactly does a plan include?', a: 'The package lists the work. Revisions, who posts, the ad scope and working hours are agreed in writing before we start.' },
  { q: 'Are taxes included?', a: 'No. Prices leave out GST, ad spend and outside production costs such as models or locations.' },
  { q: 'Do you work outside India?', a: 'Yes. We take clients in the US, the UK and elsewhere, billed in US dollars, directly or through Upwork, Fiverr and LinkedIn.' },
  { q: 'Can I buy one job instead of a plan?', a: 'Yes. 10 posts start at ₹3,000, a landing page at ₹5,000 and a business website at ₹12,000.' },
  { q: 'Which businesses do you take on?', a: 'Mostly clinics, property agents, salons, coaching institutes, fashion and D2C brands, and restaurants.' },
]

export const CREDITS = [
  ['Dental chair', 'IrfanDP', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dental_chair_in_a_dentist_clinic.jpg'],
  ['House', 'Shixart1985', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Modern_house_exterior_with_red_roof_and_landscaped_garden_under_clear_blue_sky.jpg'],
  ['Hair salon', 'Daderot', 'CC0', 'https://commons.wikimedia.org/wiki/File:Hair_salon_-_Arlington,_MA.jpg'],
  ['Classroom', 'Paul The Writer', 'CC0', 'https://commons.wikimedia.org/wiki/File:Rows_of_Desks_in_Lecture_Theatre.jpg'],
  ['Clothes rail', 'Little Green Dress', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Kledingruil_kledingrek.jpg'],
  ['Restaurant', 'Premeditated Chaos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:St._Lawrence_restaurant_interior_dining_area_view.jpg'],
]

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

/** the copy bundled with the client: shown before the API answers, and if it is down */
export const FALLBACK: Content = { services: SERVICES, plans: PLANS, jobs: JOBS, faqs: FAQ, niches: NICHES }
