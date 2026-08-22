import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import type { CountryCode } from 'libphonenumber-js'
import MOBILE_EXAMPLES from 'libphonenumber-js/examples.mobile.json'

const SPANISH_COUNTRY_NAMES = new Intl.DisplayNames(['es'], { type: 'region' })

export interface IPhoneCountry {
  code: CountryCode
  name: string
  callingCode: string
  searchValue: string
}

export type IPhoneCountryOption = IPhoneCountry

export const DEFAULT_PHONE_COUNTRY = 'BO' as CountryCode

const buildCountryName = (code: CountryCode): string => {
  try {
    return SPANISH_COUNTRY_NAMES.of(code) ?? code
  } catch {
    return code
  }
}

export const PHONE_COUNTRY_OPTIONS: IPhoneCountry[] = getCountries()
  .map(code => {
    const callingCode = getCountryCallingCode(code)
    const name = buildCountryName(code)
    return {
      code,
      name,
      callingCode,
      searchValue: `${name} ${code} +${callingCode}`.toLowerCase()
    }
  })
  .sort((left, right) => left.name.localeCompare(right.name, 'es'))

export const findCountryOption = (code: string | undefined) =>
  PHONE_COUNTRY_OPTIONS.find(option => option.code === code)

export const findPhoneCountry = (code: string | undefined) =>
  findCountryOption(code)

export const filterPhoneCountries = (query: string): IPhoneCountry[] => {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return PHONE_COUNTRY_OPTIONS

  return PHONE_COUNTRY_OPTIONS.filter(country =>
    country.searchValue.includes(normalized)
  )
}

/**
 * The placeholder has to match what the field expects, so it shows the national number for
 * the selected country instead of a fixed Bolivian sample.
 */
export const getExampleNationalNumber = (countryCode: CountryCode): string =>
  MOBILE_EXAMPLES[countryCode] ?? '123456789'
