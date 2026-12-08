import { useContent } from '@/context/content'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Head } from '@/components/common/SectionHead'
import clsx from 'clsx'

export function Faq() {
  const { faqs } = useContent()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-h" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Head id="faq-h" kicker="faqs" title={<>Questions before <span className="text-red">you sign.</span></>} />
          <img src="./art/faq.svg" alt="A cheerful cartoon person surrounded by question marks, with a speech bubble asking who pays" width={480} height={560} loading="lazy" className="mt-8 hidden w-full max-w-xs rounded-[24px] bg-surface lg:block" />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map(({ q, a }, k) => (
            <div key={q} className="border-b border-line">
              <h3>
                <button type="button" aria-expanded={open === k} aria-controls={`faq-${k}`} onClick={() => setOpen(open === k ? null : k)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[20px] font-bold hover:text-red sm:text-[22px]">
                  {q}
                  <motion.span animate={{ rotate: open === k ? 180 : 0 }} className={clsx('grid h-10 w-10 shrink-0 place-items-center rounded-full', open === k ? 'bg-red text-white' : 'bg-surface')}><ChevronDown size={20} /></motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === k && (
                  <motion.div id={`faq-${k}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[17px] text-muted">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
