import { motion } from 'motion/react'
import { USD } from '@/data/content'
import { Arrow, BrandIcon } from '@/components/common/ui'
import { Head } from '@/components/common/SectionHead'

export function International() {
  return (
    <section id="international" aria-labelledby="intl-h" className="section bg-ink text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Head light id="intl-h" kicker="Outside India" title={<>Prices for the US, UK <span className="text-red">and Europe.</span></>} sub="Billed in US dollars, at entry-level rates." />
          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {USD.map(([k, v]) => (
              <li key={k} className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-red">
                <span className="text-[17px]">{k}</span><span className="num font-display text-[20px] font-bold">{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#book" className="btn btn-red">Request a quote in dollars <Arrow /></a>
            <span className="text-[15px] text-white/70">or hire us through</span>
            <span className="flex items-center gap-4 rounded-full bg-white px-5 py-2.5">
              <BrandIcon name="upwork" h={22} /><BrandIcon name="fiverr" h={18} /><BrandIcon name="linkedin" h={22} />
            </span>
          </div>
        </div>
        <motion.div initial={{ rotate: -6, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="overflow-hidden rounded-[28px] bg-paper lg:col-span-5 lg:col-start-8">
          <img src="./art/world.svg" alt="A cartoon globe with pins in North America, the UK and India joined by dotted flight paths, and a laptop with a dollar sign" width={640} height={560} loading="lazy" className="w-full" />
        </motion.div>
      </div>
    </section>
  )
}
