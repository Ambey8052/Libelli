import { useContent } from '@/context/content'
import { Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { inr } from '@/data/content'
import { Arrow, CountUp } from '@/components/common/ui'
import { EventView, PlanView } from '@/components/three/Lazy3D'
import { CreatorIcon } from '@/components/common/CreatorIcon'
import { useBooking } from '@/context/booking'
import { onPriceTab, type PriceTab } from '@/lib/events'
import { useWebGL } from '@/hooks/useWebGL'
import { spring } from '@/lib/constants'
import { Head } from '@/components/common/SectionHead'
import { type LiveEvent, type PlanItem } from '@/types'
import clsx from 'clsx'

export function Pricing() {
  const { plans, jobs, creatorServices, events } = useContent()
  const { open } = useBooking()
  const [tab, setTab] = useState<PriceTab>('plans')
  useEffect(() => onPriceTab(setTab), [])
  return (
    <section id="pricing" aria-labelledby="price-h" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head id="price-h" kicker="Pricing" title={<>Prices you can <span className="text-red">see.</span></>} sub={tab === 'creators' ? 'Each creator service is paid the way its card says: commission, revenue split, by the hour or by the month.' : 'Ad spend, GST and outside production costs are billed separately.'} />
          <div role="tablist" aria-label="Price list" className="flex w-full rounded-full bg-surface p-1.5 sm:w-auto">
            {(['plans', 'jobs', 'creators'] as const).map(t => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={clsx('relative min-h-11 flex-1 whitespace-nowrap rounded-full px-2.5 text-[14px] font-bold sm:flex-none sm:px-5 sm:text-[15px]', tab === t ? 'text-white' : 'text-ink')}>
                {tab === t && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-red" transition={spring} />}
                <span className="relative">{TAB_NAMES[t]}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          {tab === 'plans' ? (
            <motion.div key="plans" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="mt-12 grid gap-5 lg:grid-cols-3">
              {plans.map((p, k) => <PlanCard key={p.name} p={p} k={k} />)}
            </motion.div>
          ) : tab === 'creators' ? (
            <motion.div key="creators" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="mt-12">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {creatorServices.map(c => (
                  <motion.article key={c.key} whileHover={{ y: -6 }} transition={spring} className="flex flex-col rounded-[24px] border border-line bg-white p-6 hover:border-red">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-surface text-red"><CreatorIcon name={c.icon} size={20} /></span>
                      <span className="label rounded-full border border-red px-3 py-1 text-red">{c.model}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[20px] font-bold">{c.title}</h3>
                    <p className="mt-2 text-muted">{c.text}</p>
                  </motion.article>
                ))}
              </div>
              <h3 className="mt-14 font-display text-[clamp(24px,2.4vw,30px)] font-bold">Contests and offers this month</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {events.map(ev => <EventCard key={ev.slug} ev={ev} onReserve={() => open('creator', ev.slug)} />)}
              </div>
            </motion.div>
          ) : (
            <motion.div key="jobs" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {jobs.map(j => (
                <motion.a key={j.name} href="#book" whileHover={{ y: -6 }} transition={spring} className="group flex min-h-[200px] flex-col rounded-[24px] border border-line bg-white p-6 hover:border-red">
                  <h3 className="font-display text-[20px] font-bold">{j.name}</h3>
                  <p className="mt-auto pt-6 font-display text-[36px] font-bold text-red">from <CountUp value={j.price} format={inr} /></p>
                  <p className="text-[14px] text-muted">{j.unit || 'one time'}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold group-hover:text-red">Ask for this <Arrow /></span>
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

const TAB_NAMES: Record<PriceTab, string> = { plans: 'Monthly plans', jobs: 'Single jobs', creators: 'For creators' }

function EventCard({ ev, onReserve }: { ev: LiveEvent; onReserve: () => void }) {
  const gl = useWebGL()
  const [hot, setHot] = useState(false)
  const flat = <span className="grid h-full place-items-center text-red"><CreatorIcon name={ev.icon} size={56} /></span>
  return (
    <motion.article whileHover={{ y: -6 }} transition={spring} onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-line bg-white hover:border-red">
      <div className="relative h-44 bg-surface">
        {gl ? <Suspense fallback={flat}><EventView icon={ev.icon} hot={hot} /></Suspense> : flat}
        <span className="label absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-red">{ev.kind}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h4 className="font-display text-[20px] font-bold">{ev.title}</h4>
        <p className="mt-2 text-[15px] text-muted">{ev.benefit}</p>
        <p className="mt-auto pt-5 font-display text-[30px] font-bold text-red">{ev.price ? inr(ev.price) : 'Free'}<span className="ml-2 font-sans text-[14px] font-medium text-muted">{ev.priceNote}</span></p>
        <button type="button" onClick={onReserve} className="btn btn-ghost mt-4 justify-center">Reserve a spot <Arrow /></button>
      </div>
    </motion.article>
  )
}

function PlanCard({ p, k }: { p: PlanItem; k: number }) {
  const gl = useWebGL()
  const [hot, setHot] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 0 })
  return (
    <motion.article ref={ref} whileHover={{ y: -8 }} transition={spring}
      onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}
      onPointerMove={e => { const r = ref.current!.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }) }}
      className={clsx('group relative flex flex-col overflow-hidden rounded-[28px] border-2 bg-white p-7', p.featured ? 'border-red shadow-[0_30px_60px_-30px_rgba(228,0,30,.55)] lg:-my-4 lg:py-11' : 'border-line')}>
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(228,0,30,.10), transparent 60%)` }} />
      {p.featured && <span className="label mb-4 self-start rounded-full bg-red px-3 py-1 text-white">Recommended</span>}
      <div className="relative -mx-2 h-40 overflow-hidden rounded-[20px] bg-surface">
        {(() => { const svg = <img src={`./art/${p.art}.svg`} alt="" width={480} height={220} loading="lazy" className="h-full w-full object-contain p-4" />
          return gl ? <Suspense fallback={svg}><PlanView index={k} hot={hot} /></Suspense> : svg })()}
      </div>
      <h3 className="mt-5 font-display text-[24px] font-bold">{p.name}</h3>
      <p className="mt-1 text-[15px] text-muted">{p.for}</p>
      <p className="mt-6 font-display text-[48px] font-bold leading-none"><CountUp value={p.price} format={inr} /><span className="ml-2 font-sans text-[15px] font-medium text-muted">a month</span></p>
      <a href="#book" className={clsx('btn mt-7 justify-center', p.featured ? 'btn-red' : 'btn-ghost')}>Get this plan <Arrow /></a>
      <ul className="mt-7 space-y-3">
        {p.items.map(i => <li key={i} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface text-red"><Check size={15} strokeWidth={3} /></span>{i}</li>)}
      </ul>
    </motion.article>
  )
}
