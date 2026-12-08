import { useState } from 'react'
import { motion } from 'motion/react'
import { FEES, inr } from '@/data/content'
import { BrandIcon, CountUp } from '@/components/common/ui'
import { spring } from '@/lib/constants'
import { Head } from '@/components/common/SectionHead'
import clsx from 'clsx'

export function Calculator() {
  const [ads, setAds] = useState(10000)
  const [f, setF] = useState(0)
  const fee = FEES[f].fee
  const gst = fee * 0.18
  const total = ads + fee + gst
  const min = 3000, max = 100000
  const adsPct = (ads / (ads + fee)) * 100
  return (
    <section id="budget" aria-labelledby="budget-h" className="section bg-ink text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Head light id="budget-h" kicker="The ad budget rule" title={<>Your ad budget goes to Meta and Google, <span className="text-red">not to us.</span></>}
            sub="You pay the platforms from your own ad account. Our fee is separate, so you always see what went on ads and what went to the agency. Move the slider." />
          <img src="./art/budget.svg" alt="A cartoon shop owner splitting coins into two jars, one marked ads and one marked fee" width={560} height={440} loading="lazy" className="mt-8 hidden w-full max-w-md rounded-[24px] bg-paper lg:block" />
        </div>
        <div className="rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-8 lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="ads" className="font-display text-[20px] font-bold">Monthly ad budget</label>
            <span className="font-display text-[28px] font-bold text-red"><CountUp value={ads} format={inr} duration={0.3} /></span>
          </div>
          <input id="ads" type="range" min={min} max={max} step={1000} value={ads} onChange={e => setAds(+e.target.value)}
            style={{ ['--fill' as string]: `${((ads - min) / (max - min)) * 100}%` }} className="mt-5" aria-valuetext={inr(ads)} />
          <div className="mt-2 flex justify-between text-[14px] text-muted"><span>{inr(min)}</span><span>{inr(max)}</span></div>

          <p className="mt-7 font-display text-[20px] font-bold" id="fee-label">What we run for you</p>
          <div role="radiogroup" aria-labelledby="fee-label" className="mt-3 flex flex-wrap gap-2">
            {FEES.map((x, k) => (
              <button key={x.label} role="radio" aria-checked={k === f} onClick={() => setF(k)}
                className={clsx('relative min-h-11 rounded-full border-2 px-4 text-[15px] font-semibold', k === f ? 'border-ink text-white' : 'border-line hover:border-ink')}>
                {k === f && <motion.span layoutId="fee" className="absolute inset-0 -m-[2px] rounded-full bg-ink" transition={spring} />}
                <span className="relative">{x.label} · {inr(x.fee)}</span>
              </button>
            ))}
          </div>

          {/* the split, drawn */}
          <div className="mt-8 flex h-14 overflow-hidden rounded-2xl" aria-hidden>
            <motion.div className="flex items-center gap-2 bg-surface px-3" animate={{ width: `${adsPct}%` }} transition={spring}>
              <BrandIcon name="meta" h={18} /><BrandIcon name="google-ads" h={18} />
            </motion.div>
            <motion.div className="flex items-center justify-end bg-red px-3" animate={{ width: `${100 - adsPct}%` }} transition={spring}>
              <img src="./wordmark-white.png" alt="" className="h-4 w-auto" />
            </motion.div>
          </div>

          <dl className="mt-6 divide-y divide-line text-[16px]">
            <Row k="Ad budget, paid by you straight to Meta or Google" v={inr(ads)} />
            <Row k="Libelli fee" v={inr(fee)} />
            <Row k="GST at 18% on our fee" v={inr(gst)} />
            <div className="flex items-baseline justify-between gap-4 pt-4">
              <dt className="font-display text-[20px] font-bold">Total for the month</dt>
              <dd className="font-display text-[32px] font-bold text-red"><CountUp value={total} format={inr} duration={0.4} /></dd>
            </div>
          </dl>
          <p className="mt-3 text-[14px] text-muted">Meta and Google add their own tax on ad spend, billed to your ad account.</p>
        </div>
      </div>
    </section>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex items-baseline justify-between gap-4 py-3"><dt className="text-muted">{k}</dt><dd className="num font-bold">{v}</dd></div>
}
