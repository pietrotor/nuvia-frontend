/**
 * WhatsApp is the channel the business runs on, so every screen that shows a phone opens
 * the same conversation. `wa.me` only takes digits: the plus sign and any separator the
 * panel added for reading break the link.
 */
export const whatsappLink = (phoneE164: string): string =>
  `https://wa.me/${phoneE164.replace(/\D/g, '')}`

export const phoneCallLink = (phoneE164: string): string =>
  `tel:${phoneE164.replace(/[^\d+]/g, '')}`
