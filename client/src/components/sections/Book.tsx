import { useContent } from '@/context/content'
import { useBooking, type Audience } from '@/context/booking'
import { sendCreatorLead, sendLead } from '@/services/api'
import { useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CONTACT, img, inr } from '@/data/content'
import { Arrow } from '@/components/common/ui'
import { Head } from '@/components/common/SectionHead'
import { spring } from '@/lib/constants'
import clsx from 'clsx'

type State = 'idle' | 'sending' | 'sent' | 'failed'
const field = 'mt-2 w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-[16px] outline-none transition focus:border-red aria-[invalid=true]:border-red'
const TABS: [Audience, string][] = [['business', 'I run a business'], ['creator', "I'm a creator"]]

export function Book() {
  const { audience, setAudience } = useBooking()
  return (
    <section id="book" aria-labelledby="book-h" className="section bg-surface">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Head id="book-h" kicker="Free strategy call" title={<>Book a <span className="text-red">strategy call.</span></>}
            sub={audience === 'creator' ? 'Tell us about your page and we will come back with the brands, clips and paperwork we would take off your hands.' : 'Tell us about your business and we will come back with a plan and a price.'} />
          <div role="tablist" aria-label="Who is booking" className="mt-8 inline-flex rounded-full bg-white p-1.5">
            {TABS.map(([a, label]) => (
              <button key={a} id={`tab-${a}`} type="button" role="tab" aria-selected={audience === a} aria-controls="book-form" onClick={() => setAudience(a)}
                className={clsx('relative min-h-11 rounded-full px-5 text-[15px] font-bold', audience === a ? 'text-white' : 'text-ink')}>
                {audience === a && <motion.span layoutId="book-tab" className="absolute inset-0 rounded-full bg-red" transition={spring} />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          <div id="book-form" role="tabpanel" aria-labelledby={`tab-${audience}`}>
            {audience === 'creator' ? <CreatorForm key="creator" /> : <BusinessForm key="business" />}
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {audience === 'creator' ? (
            <motion.img key="creator" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
              src={img('creator-live-selling')} srcSet={`${img('creator-live-selling', 500)} 500w, ${img('creator-live-selling')} 960w`} sizes="(max-width: 1024px) 100vw, 40vw"
              alt="A creator talks to her phone on a stand during a live session, with products laid out on the table" width={960} height={640} loading="lazy"
              className="aspect-[4/5] w-full rounded-[28px] object-cover lg:col-span-5 lg:col-start-8" />
          ) : (
            <motion.img key="business" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
              src="./art/book.svg" alt="A cartoon video call on a laptop between two people, a calendar with one day circled and a mug of tea" width={640} height={560} loading="lazy"
              className="w-full rounded-[28px] bg-paper lg:col-span-5 lg:col-start-8" />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

/** sends, then shows the server's field messages under the right fields when it refuses */
function useSend<E>(setErrors: (e: E) => void) {
  const [state, setState] = useState<State>('idle')
  async function send(fn: () => Promise<unknown>) {
    setState('sending')
    try { await fn(); setState('sent') } catch (ex) {
      const fields = (ex as { fields?: E }).fields
      if (fields) setErrors(fields)
      setState('failed')
    }
  }
  return { state, send }
}

/** errors are set in field order, so the first key is the first wrong field (aria-invalid is not rendered yet here) */
const focusFirstError = (err: object, prefix = '') => document.getElementById(prefix + Object.keys(err)[0])?.focus()

type BizErrors = Partial<Record<'name' | 'contact' | 'business', string>>

function BusinessForm() {
  const { niches, plans } = useContent()
  const [errors, setErrors] = useState<BizErrors>({})
  const { state, send } = useSend<BizErrors>(setErrors)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const err: BizErrors = {}
    if (!d.name?.trim()) err.name = 'Write your name so we know who to ask for.'
    if (!d.contact?.trim() || !(/@/.test(d.contact) || /\d{8,}/.test(d.contact.replace(/\D/g, '')))) err.contact = 'Write an email address or a WhatsApp number.'
    if (!d.business) err.business = 'Choose the kind of business, or Something else.'
    setErrors(err)
    if (Object.keys(err).length) return focusFirstError(err)
    send(() => sendLead({ name: d.name, contact: d.contact, business: d.business, plan: d.plan, message: d.message, website: d.website }))
  }
  if (state === 'sent') return <Sent>Your call request is in. We will write back to book a time.</Sent>
  return (
    <form onSubmit={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <F label="Your name" id="name" error={errors.name}><input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" /></F>
      <F label="Email or WhatsApp" id="contact" error={errors.contact}><input id="contact" name="contact" autoComplete="email" spellCheck={false} className={field} aria-invalid={!!errors.contact} aria-describedby="contact-err" /></F>
      <F label="Your business" id="business" error={errors.business}>
        <select id="business" name="business" defaultValue="" className={field} aria-invalid={!!errors.business} aria-describedby="business-err">
          <option value="" disabled>Choose one</option>{niches.filter(n => n.key !== 'creator').map(n => <option key={n.key}>{n.title}</option>)}<option>Something else</option>
        </select>
      </F>
      <F label="Package" id="plan">
        <select id="plan" name="plan" className={field}>
          <option>Not sure yet</option>{plans.map(p => <option key={p.name}>{p.name}, {inr(p.price)}</option>)}<option>A single job</option><option>Paid posts from local creators</option>
        </select>
      </F>
      <div className="sm:col-span-2"><F label="What do you want more of?" id="message"><textarea id="message" name="message" rows={3} autoComplete="off" className={field} /></F></div>
      <Submit state={state} />
    </form>
  )
}

type CreatorErrors = Partial<Record<'name' | 'email' | 'page' | 'followers', string>>

function fit(n: number) {
  if (!n) return ''
  if (n < 10000) return 'We manage pages from 10k followers. Book anyway and we will tell you what to work on first.'
  if (n > 100000) return 'Above 100k we take pages case by case. Tell us what you need help with.'
  return 'Your page is in the range we manage.'
}

function CreatorForm() {
  const { creatorServices, events } = useContent()
  const { event } = useBooking()
  // "Reserve a spot" in Pricing can change the event while this form is open: follow it
  const [picked, setPicked] = useState(event)
  const [lastEvent, setLastEvent] = useState(event)
  if (event !== lastEvent) { setLastEvent(event); setPicked(event) }
  const [errors, setErrors] = useState<CreatorErrors>({})
  const [followers, setFollowers] = useState('')
  const { state, send } = useSend<CreatorErrors>(setErrors)
  const count = Number(followers.replace(/\D/g, ''))
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const err: CreatorErrors = {}
    if (!d.name?.trim()) err.name = 'Write your name so we know who to ask for.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email?.trim() ?? '')) err.email = 'Write an email address we can reply to.'
    if (!d.page?.trim()) err.page = 'Write your Instagram or YouTube handle or link.'
    if (!count) err.followers = 'Write your follower count as a number.'
    setErrors(err)
    if (Object.keys(err).length) return focusFirstError(err, 'c-')
    send(() => sendCreatorLead({ name: d.name, email: d.email, page: d.page, followers: count, help: d.help, event: d.event, website: d.website }))
  }
  if (state === 'sent') return <Sent>Your request is in. We will look at your page and write back.</Sent>
  return (
    <form onSubmit={submit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <F label="Your name" id="c-name" error={errors.name}><input id="c-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="c-name-err" /></F>
      <F label="Email" id="c-email" error={errors.email}><input id="c-email" name="email" type="email" autoComplete="email" spellCheck={false} className={field} aria-invalid={!!errors.email} aria-describedby="c-email-err" /></F>
      <F label="Instagram or YouTube page" id="c-page" error={errors.page}><input id="c-page" name="page" autoComplete="url" spellCheck={false} placeholder="@yourhandle…" className={field} aria-invalid={!!errors.page} aria-describedby="c-page-err" /></F>
      <F label="Followers" id="c-followers" error={errors.followers}>
        <input id="c-followers" name="followers" inputMode="numeric" autoComplete="off" placeholder="25000…" value={followers} onChange={e => setFollowers(e.target.value)}
          className={field} aria-invalid={!!errors.followers} aria-describedby="c-followers-err c-fit" />
        <p id="c-fit" aria-live="polite" className={clsx('mt-1.5 text-[14px] font-semibold', count >= 10000 && count <= 100000 ? 'text-ink' : 'text-muted', !fit(count) && 'hidden')}>{fit(count)}</p>
      </F>
      <F label="What do you want help with?" id="c-help">
        <select id="c-help" name="help" className={field}><option>Not sure yet</option>{creatorServices.map(c => <option key={c.key}>{c.title}</option>)}</select>
      </F>
      <F label="Contest or offer" id="c-event">
        <select id="c-event" name="event" value={picked} onChange={e => setPicked(e.target.value)} className={field}><option value="">None</option>{events.map(ev => <option key={ev.slug} value={ev.slug}>{ev.title}</option>)}</select>
      </F>
      <Submit state={state} />
    </form>
  )
}

/** hidden from people; bots fill it and the server drops the request */
function Honeypot() {
  return <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
}

function Sent({ children }: { children: ReactNode }) {
  return <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" className="mt-6 rounded-2xl bg-white p-6 text-[18px] font-semibold">{children}</motion.p>
}

function Submit({ state }: { state: State }) {
  return (
    <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
      <button type="submit" className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send the request'} <Arrow /></button>
      {state === 'failed' && <p role="alert" className="text-[15px] font-semibold text-red">That did not send. Email us at {CONTACT.email}.</p>}
    </div>
  )
}

function F({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-bold">{label}</label>
      {children}
      <p id={`${id}-err`} className={clsx('mt-1.5 text-[14px] font-semibold text-red', !error && 'hidden')}>{error}</p>
    </div>
  )
}
