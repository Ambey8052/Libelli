import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getContent } from '@/services/api'
import { FALLBACK } from '@/data/content'
import type { Content } from '@/types'

const Ctx = createContext<Content>(FALLBACK)

/** Loads services, plans, jobs, FAQs, niches, creator services and live events from the API; the bundled copy shows until then (and if the API is down). */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(FALLBACK)
  useEffect(() => {
    const ac = new AbortController()
    getContent(ac.signal)
      .then(c => setContent({
        services: c.services?.length ? c.services : FALLBACK.services,
        plans: c.plans?.length ? c.plans : FALLBACK.plans,
        jobs: c.jobs?.length ? c.jobs : FALLBACK.jobs,
        faqs: c.faqs?.length ? c.faqs : FALLBACK.faqs,
        niches: c.niches?.length ? c.niches : FALLBACK.niches,
        creatorServices: c.creatorServices?.length ? c.creatorServices : FALLBACK.creatorServices,
        events: c.events?.length ? c.events : FALLBACK.events,
      }))
      .catch(() => { /* keep the bundled copy */ })
    return () => ac.abort()
  }, [])
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => useContext(Ctx)
