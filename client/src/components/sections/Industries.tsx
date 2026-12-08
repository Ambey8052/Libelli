import { useContent } from '@/context/content'
import { motion } from 'motion/react'
import { img } from '@/data/content'
import { spring } from '@/lib/constants'
import { Head } from '@/components/common/SectionHead'
import clsx from 'clsx'

export function Industries() {
  const { niches } = useContent()
  const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-12 xl:col-span-12']
  return (
    <section id="industries" aria-labelledby="ind-h" className="section bg-surface">
      <div className="wrap">
        <Head id="ind-h" kicker="Industries" title={<>Six kinds of business <span className="text-red">we market.</span></>} sub="Each buys differently, so each gets its own plan." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {niches.map((n, k) => (
            <motion.article key={n.key} whileHover={{ y: -4 }} transition={spring} className={clsx('group overflow-hidden rounded-[24px] bg-white', spans[k], k === 5 && 'lg:grid lg:grid-cols-12')}>
              <div className={clsx('relative overflow-hidden', k === 5 ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[320px]' : k < 2 ? 'aspect-[16/10] lg:aspect-auto lg:h-[340px]' : 'aspect-[16/10]')}>
                <img src={img(n.photo)} srcSet={`${img(n.photo, 500)} 500w, ${img(n.photo)} 960w`} sizes="(max-width: 640px) 100vw, 50vw" alt={n.alt} width={960} height={640} loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="label absolute bottom-4 left-4 translate-y-2 rounded-full bg-red px-3 py-1.5 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{n.result}s</span>
              </div>
              <div className={clsx('p-6', k === 5 && 'lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:p-10')}>
                <h3 className="font-display text-[22px] font-bold leading-tight">{n.title}</h3>
                <p className="mt-2 text-muted">{n.line}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
