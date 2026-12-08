import { type ReactNode } from 'react'
import clsx from 'clsx'

export function Head({ id, kicker, title, sub, light }: { id: string; kicker: string; title: ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={clsx('label', light ? 'text-red' : 'text-red')}>{kicker}</p>
      <h2 id={id} className="h2 mt-3">{title}</h2>
      {sub && <p className={clsx('mt-4 text-[19px]', light ? 'text-white/75' : 'text-muted')}>{sub}</p>}
    </div>
  )
}
