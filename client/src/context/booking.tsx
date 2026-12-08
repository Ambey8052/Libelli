import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type Audience = 'business' | 'creator'
type Intent = { audience: Audience; event: string }
type BookingCtx = Intent & { setAudience: (a: Audience) => void; open: (a: Audience, event?: string) => void }

const Ctx = createContext<BookingCtx | null>(null)

/** Which booking form shows (business or creator), so Services and Pricing can open it pre-filled. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<Intent>({ audience: 'business', event: '' })
  const setAudience = useCallback((audience: Audience) => setIntent(i => ({ ...i, audience })), [])
  const open = useCallback((audience: Audience, event = '') => {
    setIntent({ audience, event })
    document.getElementById('book')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [])
  const value = useMemo(() => ({ ...intent, setAudience, open }), [intent, setAudience, open])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useBooking needs <BookingProvider>')
  return c
}
