import { CONTACT, CREDITS } from '@/data/content'
import { Arrow, WhatsAppGlyph } from '@/components/common/ui'
import { Lazy3D, BrandScene } from '@/components/three/Lazy3D'
import { waLink } from '@/lib/constants'

const YEAR = new Date().getFullYear()

export function Footer() {
  const socials = [['Instagram', CONTACT.instagram], ['LinkedIn', CONTACT.linkedin], ['Upwork', CONTACT.upwork], ['Fiverr', CONTACT.fiverr]].filter(([, u]) => u)
  return (
    <footer>
      <div className="relative overflow-hidden bg-red text-white">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-10 h-[28rem] w-[28rem] rounded-full bg-red-deep/50" />
        <div className="wrap relative pb-16 pt-10 lg:pb-20">
          <h2 className="sr-only">Libelli</h2>
          <Lazy3D className="h-[420px] sm:h-[460px] lg:h-[440px]">
            <BrandScene />
          </Lazy3D>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <p className="display text-[clamp(30px,4vw,56px)] lg:col-span-8">Plans from ₹5,999 a month. Your ad budget stays yours.</p>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a href="#book" className="btn btn-white">Book a free call <Arrow /></a>
              {waLink && <a href={waLink} className="btn btn-wa"><WhatsAppGlyph /> WhatsApp</a>}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-ink pb-24 text-white/80 md:pb-0">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src="./wordmark-white.png" alt="Libelli" width={100} height={28} className="h-7 w-auto" />
            <p className="mt-4 max-w-xs">Social media, ads, websites and video for small businesses in India and abroad, and management for the creators they work with.</p>
          </div>
          <FootCol title="Services" links={[['All services', '#services'], ['Creator management', '#creators'], ['Ad budgets', '#budget'], ['How it works', '#process']]} />
          <FootCol title="Pricing" links={[['India packages', '#pricing'], ['US, UK and Europe', '#international'], ['Questions', '#faq']]} />
          <FootCol title="Contact" links={[['Email us', `mailto:${CONTACT.email}`], ...socials]} />
        </div>
        <div className="wrap flex flex-wrap items-start justify-between gap-4 border-t border-white/15 py-6 text-[14px]">
          <span>© {YEAR} Libelli. Product names and logos are trademarks of their owners.</span>
          <details className="max-w-xl">
            <summary className="cursor-pointer hover:text-white">Photographs via Wikimedia Commons</summary>
            <ul className="mt-2 space-y-1">{CREDITS.map(([t, by, lic, url]) => <li key={url}><a className="underline hover:text-white" href={url} target="_blank" rel="noreferrer">{t}</a> by {by}, {lic}</li>)}</ul>
          </details>
        </div>
      </div>
    </footer>
  )
}

function FootCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div className="lg:col-span-2 lg:first-of-type:col-start-7">
      <h3 className="label text-white">{title}</h3>
      <ul className="mt-4 space-y-2">{links.map(([t, h]) => <li key={t}><a href={h} className="inline-block py-1 hover:text-red">{t}</a></li>)}</ul>
    </div>
  )
}
