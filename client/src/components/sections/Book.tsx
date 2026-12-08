import { useContent } from '@/context/content'
import { sendLead } from '@/services/api'
import { useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { CONTACT, inr } from '@/data/content'
import { Arrow } from '@/components/common/ui'
import { Head } from '@/components/common/SectionHead'
import clsx from 'clsx'

type Errors = Partial<Record<'name' | 'contact' | 'business', string>>

export function Book() {
  const { niches, plans } = useContent()
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const err: Errors = {}
    if (!d.name?.trim()) err.name = 'Write your name so we know who to ask for.'
    if (!d.contact?.trim() || !(/@/.test(d.contact) || /\d{8,}/.test(d.contact.replace(/\D/g, '')))) err.contact = 'Write an email address or a WhatsApp number.'
    if (!d.business) err.business = 'Choose the kind of business, or Something else.'
    setErrors(err)
    if (Object.keys(err).length) { (e.currentTarget.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus(); return }
    setState('sending')
    try {
      await sendLead({ name: d.name, contact: d.contact, business: d.business, plan: d.plan, message: d.message })
      setState('sent')
    } catch (ex) {
      // the server validates too: show its field messages under the right fields
      const fields = (ex as { fields?: Errors }).fields
      if (fields) setErrors(fields)
      setState('failed')
    }
  }
  const field = 'mt-2 w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-[16px] outline-none transition focus:border-red aria-[invalid=true]:border-red'
  return (
    <section id="book" aria-labelledby="book-h" className="section bg-surface">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Head id="book-h" kicker="Free strategy call" title={<>Book a <span className="text-red">strategy call.</span></>} sub="Tell us about your business and we will come back with a plan and a price." />
          {state === 'sent' ? (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" className="mt-8 rounded-2xl bg-white p-6 text-[18px] font-semibold">Your call request is in. We will write back to book a time.</motion.p>
          ) : (
            <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
              <F label="Your name" id="name" error={errors.name}><input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" /></F>
              <F label="Email or WhatsApp" id="contact" error={errors.contact}><input id="contact" name="contact" autoComplete="email" spellCheck={false} className={field} aria-invalid={!!errors.contact} aria-describedby="contact-err" /></F>
              <F label="Your business" id="business" error={errors.business}>
                <select id="business" name="business" defaultValue="" className={field} aria-invalid={!!errors.business} aria-describedby="business-err">
                  <option value="" disabled>Choose one</option>{niches.map(n => <option key={n.key}>{n.title}</option>)}<option>Something else</option>
                </select>
              </F>
              <F label="Package" id="plan">
                <select id="plan" name="plan" className={field}><option>Not sure yet</option>{plans.map(p => <option key={p.name}>{p.name}, {inr(p.price)}</option>)}<option>A single job</option></select>
              </F>
              <div className="sm:col-span-2"><F label="What do you want more of?" id="message"><textarea id="message" name="message" rows={3} autoComplete="off" className={field} /></F></div>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send the request'} <Arrow /></button>
                {state === 'failed' && <p role="alert" className="text-[15px] font-semibold text-red">That did not send. Email us at {CONTACT.email}.</p>}
              </div>
            </form>
          )}
        </div>
        <motion.img initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}
          src="./art/book.svg" alt="A cartoon video call on a laptop between two people, a calendar with one day circled and a mug of tea" width={640} height={560} loading="lazy"
          className="w-full rounded-[28px] bg-paper lg:col-span-5 lg:col-start-8" />
      </div>
    </section>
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
