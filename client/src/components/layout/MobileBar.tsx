import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { WhatsAppGlyph } from '@/components/common/ui'
import { waLink, spring } from '@/lib/constants'

export function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.7)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.nav aria-label="Quick actions" initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={spring}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-paper/95 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <a href="#book" className="btn btn-red flex-1 justify-center">Book a free call</a>
          {waLink && <a href={waLink} className="btn btn-wa" aria-label="Chat on WhatsApp"><WhatsAppGlyph /></a>}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
