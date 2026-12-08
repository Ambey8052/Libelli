import { CONTACT } from '@/data/content'

export const waLink = CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hi Libelli, I would like to know more about your plans.')}`
  : ''

export const spring = { type: 'spring', stiffness: 380, damping: 26 } as const
