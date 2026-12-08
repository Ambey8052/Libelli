import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { STEPS } from '@/data/content'
import { Head } from '@/components/common/SectionHead'
import { type StepItem } from '@/types'
import clsx from 'clsx'

export function Process() {
  const [active, setActive] = useState(0)
  return (
    <section id="process" aria-labelledby="proc-h" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Head id="proc-h" kicker="How it works" title={<>How a month with <span className="text-red">Libelli</span> goes</>} />
            <div className="relative mt-10 hidden aspect-[8/7] overflow-hidden rounded-[28px] bg-surface lg:block">
              <AnimatePresence mode="wait">
                <motion.img key={active} src={`./art/${STEPS[active].art}.svg`} alt={STEPS[active].alt} width={640} height={560}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}
                  className="absolute inset-0 h-full w-full object-contain p-6" />
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 flex gap-2" aria-hidden>
                {STEPS.map((_, k) => <span key={k} className={clsx('h-2 rounded-full transition-all duration-300', k === active ? 'w-8 bg-red' : 'w-2 bg-ink/20')} />)}
              </div>
            </div>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {STEPS.map((s, k) => <Step key={s.title} s={s} k={k} active={active === k} onActive={() => setActive(k)} />)}
        </ol>
      </div>
    </section>
  )
}

function Step({ s, k, active, onActive }: { s: StepItem; k: number; active: boolean; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { amount: 0.6 })
  useEffect(() => { if (inView) onActive() }, [inView, onActive])
  return (
    <li ref={ref} className="flex min-h-[52vh] flex-col justify-center border-b border-line py-10 last:border-0 lg:min-h-[60vh]">
      <div className="flex items-center gap-4">
        <span className={clsx('grid h-14 w-14 place-items-center rounded-full font-display text-[22px] font-bold transition-colors duration-300', active ? 'bg-red text-white' : 'bg-surface text-ink')}>{k + 1}</span>
        <p className="label text-muted">{s.when}</p>
      </div>
      <h3 className={clsx('mt-5 font-display text-[clamp(30px,3.4vw,46px)] font-bold leading-none transition-colors duration-300', active ? 'text-ink' : 'text-ink/35')}>{s.title}</h3>
      <p className="mt-4 max-w-md text-[18px] text-muted">{s.text}</p>
      <img src={`./art/${s.art}.svg`} alt={s.alt} width={640} height={560} loading="lazy" className="mt-6 aspect-[8/7] w-full rounded-[24px] bg-surface object-contain p-4 lg:hidden" />
    </li>
  )
}
