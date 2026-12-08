import { useContent } from '@/context/content'
import { useBooking } from '@/context/booking'
import { Suspense, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Languages, Scissors } from 'lucide-react'
import { Arrow, BrandIcon } from '@/components/common/ui'
import { CreatorIcon } from '@/components/common/CreatorIcon'
import { ServiceView } from '@/components/three/Lazy3D'
import { useWebGL } from '@/hooks/useWebGL'
import { spring } from '@/lib/constants'
import { showPriceTab } from '@/lib/events'
import { img, REPURPOSE_OUTPUTS } from '@/data/content'
import { Head } from '@/components/common/SectionHead'
import { type ServiceItem } from '@/types'

export function Services() {
  const { services } = useContent()
  const business = services.filter(s => !s.featured)
  const creator = services.find(s => s.featured)
  return (
    <section id="services" aria-labelledby="svc-h" className="section">
      <div className="wrap">
        <Head id="svc-h" kicker="Services" title={<>Marketing for businesses, <span className="text-red">management for creators.</span></>}
          sub="Six services for shops, clinics and brands, and one for the creators they work with. The same team runs all of them." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {business.map((s, k) => <ServiceCard key={s.title} s={s} k={k} />)}
          {creator && <CreatorCard s={creator} />}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ s, k }: { s: ServiceItem; k: number }) {
  const gl = useWebGL()
  const [hot, setHot] = useState(false)
  const svg = <img src={`./art/${s.art}.svg`} alt="" width={640} height={560} loading="lazy" className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.06]" />
  return (
    <motion.article whileHover={{ y: -6 }} transition={spring} onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-line bg-white hover:shadow-[0_24px_50px_-28px_rgba(228,0,30,.45)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <div aria-hidden className="absolute inset-x-10 bottom-3 h-6 rounded-[50%] bg-ink/10 blur-md" />
        {gl ? <Suspense fallback={svg}><ServiceView art={s.art} hot={hot} /></Suspense> : svg}
        <span className="label absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-red">0{k + 1}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[22px] font-bold leading-tight">{s.title}</h3>
        <p className="mt-2 text-muted">{s.text}</p>
        {s.icons.length > 0 && <div className="mt-auto flex gap-3 pt-5">{s.icons.map(i => <BrandIcon key={i} name={i} h={22} />)}</div>}
      </div>
    </motion.article>
  )
}

/** The seventh service, full width: the 3D creator rig, what we do for creators, and one long video cut into clips. */
function CreatorCard({ s }: { s: ServiceItem }) {
  const { creatorServices } = useContent()
  const { open } = useBooking()
  const gl = useWebGL()
  const [hot, setHot] = useState(false)
  const photo = <img src={img('creator-editing-stats')} srcSet={`${img('creator-editing-stats', 500)} 500w, ${img('creator-editing-stats')} 960w`} sizes="(max-width: 1024px) 100vw, 40vw"
    alt="A creator edits a video on a laptop beside a phone showing her channel stats" width={960} height={640} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
  return (
    <motion.article id="creators" whileHover={{ y: -4 }} transition={spring} onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}
      className="group scroll-mt-28 overflow-hidden rounded-[28px] border-2 border-red bg-white sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12">
      <div className="relative min-h-[300px] overflow-hidden bg-surface lg:col-span-5 lg:min-h-full">
        {gl ? <Suspense fallback={photo}><ServiceView art={s.art} hot={hot} /></Suspense> : photo}
        {s.badge && <span className="label absolute left-5 top-5 rounded-full bg-red px-3 py-1.5 text-white">{s.badge}</span>}
      </div>
      <div className="flex flex-col p-7 lg:col-span-7 lg:p-10">
        <h3 className="font-display text-[clamp(26px,2.6vw,34px)] font-bold leading-tight">{s.title}</h3>
        <p className="mt-3 max-w-xl text-[17px] text-muted">{s.text}</p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {creatorServices.map(c => (
            <li key={c.key} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 font-semibold">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-red"><CreatorIcon name={c.icon} size={17} /></span>{c.title}
            </li>
          ))}
        </ul>
        <Splitter />
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={() => open('creator')} className="btn btn-red">Book a creator call <Arrow /></button>
          <a href="#pricing" onClick={() => showPriceTab('creators')} className="btn btn-ghost">See creator prices <Arrow /></a>
        </div>
      </div>
    </motion.article>
  )
}

/** One long video splits into six outputs: plays once in view, again on hover or on the button. */
function Splitter() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [run, setRun] = useState(0)
  const cut = reduce || seen
  return (
    <div ref={ref} onPointerEnter={() => setRun(r => r + 1)} className="mt-6 rounded-2xl border border-line p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[14px] font-bold">One long video <span className="num font-semibold text-muted">18:42</span></p>
        <button type="button" onClick={() => setRun(r => r + 1)} aria-label="Cut the video again" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-red transition-transform hover:scale-105 active:scale-95">
          <Scissors size={18} strokeWidth={2.4} aria-hidden />
        </button>
      </div>
      <div aria-hidden className="mt-2 flex h-9 gap-0 overflow-hidden rounded-xl">
        {REPURPOSE_OUTPUTS.map((o, i) => (
          <motion.span key={`${run}-${o.label}`} className="flex-1 bg-ink first:bg-red"
            initial={reduce ? false : { marginRight: 0 }} animate={{ marginRight: cut && i < REPURPOSE_OUTPUTS.length - 1 ? 4 : 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.25 }} />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {REPURPOSE_OUTPUTS.map((o, i) => (
          <motion.li key={`${run}-${o.label}`} initial={reduce ? false : { opacity: 0, y: -10 }} animate={cut ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ delay: 0.55 + i * 0.07, ...spring }} className="flex min-h-10 items-center gap-2 rounded-xl bg-paper px-3 text-[14px] font-semibold">
            {o.icon === 'dub' ? <Languages size={18} className="text-red" aria-hidden /> : <BrandIcon name={o.icon} h={18} alt="" />}{o.label}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
