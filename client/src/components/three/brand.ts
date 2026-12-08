// Shared by every 3D scene: brand colours, reduced-motion check and pointer tracking.
import type { ThreeElements } from '@react-three/fiber'

export type GroupProps = ThreeElements['group']

export const RED = '#E4001E'
export const INK = '#1C1012'
export const WHITE = '#ffffff'
export const PINK = '#FBE9E4'
export const SKIN = '#F1C29B'

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** pointer position in -1..1, read from the window so canvases can stay pointer-events: none */
export const pointer = { x: 0, y: 0 }
window.addEventListener('pointermove', e => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1
  pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
}, { passive: true })
