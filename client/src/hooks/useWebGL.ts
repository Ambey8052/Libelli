import { useState } from 'react'

let glOk: boolean | null = null

function detect() {
  if (glOk === null) {
    const c = document.createElement('canvas')
    glOk = !!(c.getContext('webgl2') || c.getContext('webgl'))
  }
  return glOk
}

/** true when the browser can draw WebGL (checked once per session) */
export function useWebGL() {
  const [ok] = useState(detect)
  return ok
}
