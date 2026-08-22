import {
  parsePhoneNumberFromString,
  type CountryCode
} from 'libphonenumber-js'

import { DEFAULT_PHONE_COUNTRY } from './countries'
import { hasPhoneExtension, normalizePhoneToE164 } from './phoneState'

const normalizeSearchToken = (value: string): string =>
  value.trim().toLowerCase().replace(/\s+/g, '')

export const buildPhoneSearchTerms = (
  query: string,
  defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): string[] => {
  const trimmed = query.trim()
  if (!trimmed || hasPhoneExtension(trimmed)) return []

  const terms = new Set<string>([trimmed])
  const digitsOnly = trimmed.replace(/\D/g, '')

  if (digitsOnly) {
    terms.add(digitsOnly)
    terms.add(`+${digitsOnly}`)
  }

  const normalized = normalizePhoneToE164(trimmed, defaultCountry)
  if (normalized) {
    terms.add(normalized)
    terms.add(normalized.replace(/\D/g, ''))

    const parsed = parsePhoneNumberFromString(normalized)
    if (parsed?.nationalNumber) {
      terms.add(parsed.nationalNumber)
    }
  }

  return [...terms]
}

export const phoneMatchesSearch = (
  phone: string | null | undefined,
  query: string,
  defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): boolean => {
  const trimmedQuery = query.trim()
  if (!trimmedQuery) return true
  if (!phone?.trim()) return false

  const queryTerms = buildPhoneSearchTerms(trimmedQuery, defaultCountry).map(
    normalizeSearchToken
  )
  const phoneTerms = buildPhoneSearchTerms(phone, defaultCountry).map(
    normalizeSearchToken
  )

  return queryTerms.some(queryTerm =>
    phoneTerms.some(
      phoneTerm =>
        phoneTerm.includes(queryTerm) || queryTerm.includes(phoneTerm)
    )
  )
}

export const matchesResourceSearch = (
  fields: Array<string | null | undefined>,
  query: string,
  phoneCountry?: CountryCode
): boolean => {
  const trimmed = query.trim()
  if (!trimmed) return true

  const queryTerms = phoneCountry
    ? buildPhoneSearchTerms(trimmed, phoneCountry).map(normalizeSearchToken)
    : [normalizeSearchToken(trimmed)]

  return fields.some(value => {
    if (!value?.trim()) return false

    const valueTerms = phoneCountry
      ? buildPhoneSearchTerms(value, phoneCountry).map(normalizeSearchToken)
      : [normalizeSearchToken(value)]

    return queryTerms.some(queryTerm =>
      valueTerms.some(
        valueTerm =>
          valueTerm.includes(queryTerm) || queryTerm.includes(valueTerm)
      )
    )
  })
}
