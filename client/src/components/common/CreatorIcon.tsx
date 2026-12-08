import { FileText, Handshake, Languages, Mic, Package, Scissors, Store, Trophy, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  handshake: Handshake, store: Store, package: Package, scissors: Scissors, mic: Mic, file: FileText,
  trophy: Trophy, shop: Store, studio: Mic, dub: Languages,
}

/** line icon for a creator service or event (brand logos use BrandIcon instead) */
export function CreatorIcon({ name, size = 20 }: { name: string; size?: number }) {
  const I = ICONS[name] ?? Package
  return <I size={size} strokeWidth={2.2} aria-hidden />
}
