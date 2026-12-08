import { useContent } from '@/context/content'
import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, MessageCircle, Send, Bookmark, BellRing, Megaphone } from 'lucide-react'
import { img } from '@/data/content'
import { Arrow, CountUp, WhatsAppGlyph } from '@/components/common/ui'
import { Lazy3D, HeroIcons } from '@/components/three/Lazy3D'
import { waLink, spring } from '@/lib/constants'
import clsx from 'clsx'

const LIKES = [1248, 862, 2031, 517, 3410, 1675]

export function Hero() {
  const { niches } = useContent()
  const [i, setI] = useState(0)
  const n = niches[i]
  return (
    <section aria-labelledby="hero-h" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-surface" />
      <div className="wrap relative grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-16">
        <div className="min-w-0 lg:col-span-6">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="label inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-red">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60 motion-reduce:hidden" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red" /></span>
            Monthly plans from ₹5,999
          </motion.p>
          <motion.h1 id="hero-h" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.5 }}
            className="display mt-6 text-[clamp(44px,6.6vw,96px)]">
            More <span className="text-red">enquiries</span> for clinics, salons and local brands
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-[34rem] text-[19px] text-muted">
            We run your Instagram and Facebook, make the reels, set up Meta and Google ads and build the page they land on. One team, one monthly fee.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="btn btn-red">Book a free strategy call <Arrow /></a>
            {waLink ? <a href={waLink} className="btn btn-wa"><WhatsAppGlyph /> Chat on WhatsApp</a> : <a href="#pricing" className="btn btn-ghost">See the packages</a>}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-10">
            <p className="label text-muted" id="niche-label">Pick a business or a creator, watch the phone</p>
            <div role="tablist" aria-labelledby="niche-label" className="no-scrollbar -mx-5 mt-3 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {niches.map((x, k) => (
                <button key={x.key} role="tab" aria-selected={k === i} aria-controls="hero-phone" onClick={() => setI(k)}
                  className={clsx('relative min-h-11 shrink-0 snap-start rounded-full border-2 px-4 text-[15px] font-semibold transition-colors',
                    k === i ? 'border-red text-white' : 'border-line bg-white hover:border-ink')}>
                  {k === i && <motion.span layoutId="chip" className="absolute inset-0 -m-[2px] rounded-full bg-red" transition={spring} />}
                  <span className="relative">{x.chip}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative min-w-0 lg:col-span-6">
          <Lazy3D className="absolute -inset-x-6 -inset-y-10 z-0 sm:-inset-x-10">
            <HeroIcons />
          </Lazy3D>
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, ...spring }}
            id="hero-phone" role="tabpanel" aria-label={`Sample post for ${n.title.toLowerCase()}`}
            className="relative z-[1] mx-auto w-[min(330px,82vw)] rounded-[46px] border-[10px] border-ink bg-white shadow-[0_40px_80px_-30px_rgba(28,16,18,.55)]">
            <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink" aria-hidden />
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-red text-[13px] font-bold text-white" aria-hidden>{n.chip[0]}</span>
              <div className="leading-tight"><p className="text-[14px] font-bold">{n.handle}</p><p className="text-[12px] text-muted">Sample post · Sponsored</p></div>
            </div>
            <div className="relative aspect-square overflow-hidden bg-surface">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img key={n.key} src={img(n.photo, 500)} alt={n.alt} width={500} height={500}
                  initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
                  className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-4 px-4 pt-3" aria-hidden>
              <motion.span key={n.key + 'h'} initial={{ scale: 0.4 }} animate={{ scale: [0.4, 1.3, 1] }} transition={{ delay: 0.3, duration: 0.5 }}><Heart size={22} className="fill-red text-red" /></motion.span>
              <MessageCircle size={22} /><Send size={22} /><Bookmark size={22} className="ml-auto" />
            </div>
            <p className="px-4 pt-1 text-[14px] font-bold"><CountUp key={n.key} value={LIKES[i % LIKES.length]} format={v => Math.round(v).toLocaleString('en-IN')} /> likes</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={n.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[64px] px-4 pb-6 pt-1 text-[14px] leading-snug">
                <b>{n.handle}</b> {n.caption}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* notifications pop in around the phone */}
          <AnimatePresence mode="wait">
            <motion.div key={n.key} className="pointer-events-none" aria-live="polite">
              <Notif className="left-0 top-[14%] sm:-left-2 lg:-left-6" delay={0.5} icon={<MessageCircle size={18} />} title="New message" text={n.message} />
              <Notif className="right-0 top-[52%] sm:-right-2 lg:-right-4" delay={0.75} icon={<BellRing size={18} />} title="New lead" text={n.result} accent />
              <Notif className="bottom-[4%] left-[4%] hidden sm:flex" delay={1} icon={<Megaphone size={18} />} title="Ad live" text="Meta · Instagram feed and reels" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Notif({ className, delay, icon, title, text, accent }: { className: string; delay: number; icon: ReactNode; title: string; text: string; accent?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: -18, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }} transition={{ delay, ...spring }}
      className={clsx(className, 'absolute z-10 flex max-w-[250px] items-start gap-3 rounded-2xl p-3 pr-4 shadow-[0_18px_40px_-18px_rgba(28,16,18,.45)]', accent ? 'bg-red text-white' : 'bg-white')}>
      <span className={clsx('grid h-8 w-8 shrink-0 place-items-center rounded-full', accent ? 'bg-white text-red' : 'bg-surface text-red')}>{icon}</span>
      <span className="leading-tight"><span className={clsx('block text-[12px] font-bold uppercase tracking-wide', accent ? 'text-white/85' : 'text-muted')}>{title}</span><span className="text-[14px] font-semibold">{text}</span></span>
    </motion.div>
  )
}
