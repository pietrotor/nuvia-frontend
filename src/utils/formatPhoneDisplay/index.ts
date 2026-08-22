import {
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode
} from 'libphonenumber-js'

import { DEFAULT_PHONE_COUNTRY } from '@/utils/phone'

/**
 * Makes an E.164 number readable in the panel. Numbers from the business country
 * show in national format; foreign numbers keep the international prefix.
 */
export interface IPhoneDisplayParts {
  /** Ready-to-render text: `—` when empty, national or international otherwise. */
  text: string
  /** Country the number belongs to, when it could be identified. */
  country: CountryCode | undefined
  /** True only for a valid number from a country other than the business one. */
  isForeign: boolean
}

export const describePhoneDisplay = (
  phoneE164: string | null | undefined,
  businessCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): IPhoneDisplayParts => {
  if (!phoneE164?.trim()) {
    return { text: '—', country: undefined, isForeign: false }
  }

  const trimmed = phoneE164.trim()
  const parsed = parsePhoneNumberFromString(trimmed)
  const resolvedBusinessCountry = isSupportedCountry(businessCountry)
    ? businessCountry
    : DEFAULT_PHONE_COUNTRY

  if (!parsed?.isValid()) {
    return { text: trimmed, country: undefined, isForeign: false }
  }

  if (parsed.country === resolvedBusinessCountry) {
    return {
      text: parsed.formatNational(),
      country: parsed.country,
      isForeign: false
    }
  }

  return {
    text: parsed.formatInternational(),
    country: parsed.country,
    isForeign: true
  }
}

export const formatPhoneDisplay = (
  phoneE164: string | null | undefined,
  businessCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): string => describePhoneDisplay(phoneE164, businessCountry).text
