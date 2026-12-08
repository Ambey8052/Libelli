import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Arrow } from '@/components/common/ui'
import clsx from 'clsx'

const LINKS = [['Services', '#services'], ['Creators', '#creators'], ['Ad budget', '#budget'], ['Industries', '#industries'], ['Pricing', '#pricing'], ['FAQ', '#faq']]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <header className={clsx('sticky top-0 z-50 transition-all duration-300', scrolled ? 'bg-paper/85 shadow-[0_8px_30px_-18px_rgba(28,16,18,.35)] backdrop-blur-md' : 'bg-paper')}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#main" aria-label="Libelli, back to top" className="shrink-0"><img src="./wordmark-red.png" alt="Libelli" width={100} height={28} className="h-7 w-auto" /></a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([t, h]) => (
            <a key={h} href={h} className="group relative rounded-full px-4 py-2 text-[15px] font-medium hover:text-red">
              {t}<span className="absolute inset-x-4 bottom-1 h-[2px] origin-left scale-x-0 bg-red transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#book" className="btn btn-red hidden sm:inline-flex">Book a free call <Arrow /></a>
          <button type="button" className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-red px-6 pt-8 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {LINKS.map(([t, h], i) => (
                <motion.a key={h} href={h} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}
                  className="display py-2 text-[40px] text-white">{t}</motion.a>
              ))}
              <a href="#book" onClick={() => setOpen(false)} className="btn btn-white mt-6 self-start">Book a free call <Arrow /></a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
