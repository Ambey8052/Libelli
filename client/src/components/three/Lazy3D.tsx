import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { useWebGL } from '@/hooks/useWebGL'

// three.js lives in its own chunk, loaded only when a scene is needed
export const HeroIcons = lazy(() => import('./Scene3D').then(m => ({ default: m.HeroIcons })))
export const BrandScene = lazy(() => import('./Scene3D').then(m => ({ default: m.BrandScene })))
export const CardsCanvas = lazy(() => import('./Cards3D').then(m => ({ default: m.CardsCanvas })))
export const ServiceView = lazy(() => import('./Cards3D').then(m => ({ default: m.ServiceView })))
export const PlanView = lazy(() => import('./Cards3D').then(m => ({ default: m.PlanView })))
export const EventView = lazy(() => import('./Cards3D').then(m => ({ default: m.EventView })))

/** mounts a 3D canvas only while it is near the screen */
export function Lazy3D({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { margin: '200px' })
  const ok = useWebGL()
  return <div ref={ref} aria-hidden className={className}>{ok && near && <Suspense fallback={null}>{children}</Suspense>}</div>
}
