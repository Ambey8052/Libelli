// Lets one section switch another's tab, e.g. "See creator prices" in Services opens the creator tab in Pricing.
export type PriceTab = 'plans' | 'jobs' | 'creators'
const PRICE_TAB = 'libelli:price-tab'

export const showPriceTab = (tab: PriceTab) => window.dispatchEvent(new CustomEvent<PriceTab>(PRICE_TAB, { detail: tab }))
export function onPriceTab(fn: (tab: PriceTab) => void) {
  const h = (e: Event) => fn((e as CustomEvent<PriceTab>).detail)
  window.addEventListener(PRICE_TAB, h)
  return () => window.removeEventListener(PRICE_TAB, h)
}
