import { useContent } from '@/context/content'
import { Suspense, useState } from 'react'
import { motion } from 'motion/react'
import { BrandIcon } from '@/components/common/ui'
import { ServiceView } from '@/components/three/Lazy3D'
import { useWebGL } from '@/hooks/useWebGL'
import { spring } from '@/lib/constants'
import { Head } from '@/components/common/SectionHead'
import { type ServiceItem } from '@/types'

export function Services() {
  const { services } = useContent()
  return (
    <section id="services" aria-labelledby="svc-h" className="section">
      <div className="wrap">
        <Head id="svc-h" kicker="Services" title={<>Six marketing services, <span className="text-red">one team.</span></>} sub="Take one, or hand us the lot. Every service is run by the same people, so your posts, ads and page tell the same story." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, k) => <ServiceCard key={s.title} s={s} k={k} />)}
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
