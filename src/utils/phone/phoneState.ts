import {
  getCountryCallingCode,
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode
} from 'libphonenumber-js'

import { DEFAULT_PHONE_COUNTRY } from './countries'

export interface IPhoneDraft {
  country: CountryCode
  nationalNumber: string
  e164: string | null
}

export interface IPhoneDraftParts {
  country: CountryCode
  nationalNumber: string
}

const EXTENSION_PATTERN = /\b(?:ext(?:ension)?|x|#|;ext=)\s*\d+/i

const resolveCountry = (
  parsedCountry: CountryCode | undefined,
  callingCode: string | undefined,
  selectedCountry: CountryCode,
  defaultCountry: CountryCode
): CountryCode => {
  if (parsedCountry) return parsedCountry
  if (!callingCode) return selectedCountry

  const selectedCallingCode = getCountryCallingCode(selectedCountry)
  const defaultCallingCode = getCountryCallingCode(defaultCountry)

  if (callingCode === selectedCallingCode) return selectedCountry
  if (callingCode === defaultCallingCode) return defaultCountry

  return selectedCountry
}

const normalizeInternationalPrefix = (value: string): string => {
  const trimmed = value.trim()
  if (trimmed.startsWith('00')) {
    return `+${trimmed.slice(2)}`
  }
  return trimmed
}

const looksInternational = (value: string): boolean => {
  const trimmed = value.trim()
  return trimmed.startsWith('+') || trimmed.startsWith('00')
}

const toSupportedCountry = (
  country: CountryCode | string | null | undefined,
  fallback: CountryCode
): CountryCode =>
  country && isSupportedCountry(country) ? country : fallback

export const hasPhoneExtension = (value: string): boolean =>
  EXTENSION_PATTERN.test(value.trim())

export const normalizePhoneToE164 = (
  nationalNumber: string,
  country: CountryCode
): string | null => {
  const trimmed = nationalNumber.trim()
  if (!trimmed || hasPhoneExtension(trimmed)) return null

  const parsed = looksInternational(trimmed)
    ? parsePhoneNumberFromString(normalizeInternationalPrefix(trimmed))
    : parsePhoneNumberFromString(trimmed, country)

  if (!parsed?.isValid()) return null
  return parsed.number
}

export const buildPhoneDraftFromE164 = (
  e164: string | null | undefined,
  defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): IPhoneDraftParts => {
  const trimmed = e164?.trim()
  if (!trimmed) {
    return {
      country: defaultCountry,
      nationalNumber: ''
    }
  }

  const parsed = parsePhoneNumberFromString(trimmed)
  if (!parsed) {
    return {
      country: defaultCountry,
      nationalNumber: trimmed.replace(/^\++/, '')
    }
  }

  return {
    country: resolveCountry(
      parsed.country,
      parsed.countryCallingCode,
      defaultCountry,
      defaultCountry
    ),
    nationalNumber: parsed.nationalNumber
  }
}

export const parsePhoneDraft = (
  value: string,
  selectedCountry: CountryCode,
  defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY
): IPhoneDraft => {
  const trimmed = value.trim()
  const fallbackCountry = toSupportedCountry(selectedCountry, defaultCountry)

  if (!trimmed) {
    return {
      country: fallbackCountry,
      nationalNumber: '',
      e164: null
    }
  }

  if (hasPhoneExtension(trimmed)) {
    const withoutExtension = trimmed.replace(EXTENSION_PATTERN, '').trim()
    const parsedWithoutExtension = parsePhoneDraft(
      withoutExtension,
      fallbackCountry,
      defaultCountry
    )

    return {
      ...parsedWithoutExtension,
      e164: null
    }
  }

  const normalizedValue = normalizeInternationalPrefix(trimmed)
  const parsed = looksInternational(trimmed)
    ? parsePhoneNumberFromString(normalizedValue)
    : parsePhoneNumberFromString(normalizedValue, fallbackCountry)

  const country = resolveCountry(
    parsed?.country,
    parsed?.countryCallingCode,
    fallbackCountry,
    defaultCountry
  )

  const nationalNumber = parsed?.nationalNumber ?? trimmed.replace(/\D/g, '')
  const e164 =
    parsed?.isValid() && !hasPhoneExtension(trimmed) ? parsed.number : null

  return {
    country,
    nationalNumber,
    e164
  }
}
