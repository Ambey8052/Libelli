import { BrandIcon } from '@/components/common/ui'

export function Platforms() {
  const list = ['instagram', 'facebook', 'meta', 'google-ads', 'youtube', 'whatsapp', 'linkedin']
  return (
    <section aria-label="Platforms we run" className="border-y border-line bg-white">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-5 py-7 md:justify-between">
        <p className="label text-muted">We work on</p>
        {list.map(n => <BrandIcon key={n} name={n} h={28} className="opacity-90 transition hover:scale-110 hover:opacity-100" />)}
      </div>
    </section>
  )
}
