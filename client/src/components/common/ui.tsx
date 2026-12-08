import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

export function Arrow() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICON_NAMES: Record<string, string> = {
  instagram: 'Instagram', facebook: 'Facebook', meta: 'Meta', 'google-ads': 'Google Ads', youtube: 'YouTube',
  whatsapp: 'WhatsApp', linkedin: 'LinkedIn', upwork: 'Upwork', fiverr: 'Fiverr',
}
export function BrandIcon({ name, h = 24, className = '', alt }: { name: string; h?: number; className?: string; alt?: string }) {
  return <img src={`./icons/${name}.svg`} alt={alt ?? ICON_NAMES[name] ?? name} height={h} style={{ height: h, width: 'auto' }} className={className} />
}

/** Counts to `value` once it scrolls into view (or whenever value changes after that). */
export function CountUp({ value, format, duration = 1.1 }: { value: number; format: (n: number) => string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(0)
  const last = useRef(0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(last.current, value, { duration, ease: [0.2, 0.7, 0.2, 1], onUpdate: v => setShown(v) })
    last.current = value
    return () => c.stop()
  }, [inView, value, reduce, duration])
  return <span ref={ref} className="num">{format(reduce ? value : shown)}</span>
}

export function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return <img src="./icons/whatsapp.svg" alt="" width={size} height={size} aria-hidden="true" />
}
