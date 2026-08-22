import { isSupportedCountry, type CountryCode } from 'libphonenumber-js'

import { useCurrentTenant } from '@/features/tenants'
import { DEFAULT_PHONE_COUNTRY } from '@/utils/phone'

export const FALLBACK_BUSINESS_COUNTRY: CountryCode = DEFAULT_PHONE_COUNTRY

export const useBusinessCountry = () => {
  const query = useCurrentTenant()

  const countryCode: CountryCode = isSupportedCountry(
    query.data?.countryCode ?? ''
  )
    ? (query.data!.countryCode as CountryCode)
    : FALLBACK_BUSINESS_COUNTRY

  return {
    countryCode,
    isLoading: query.isLoading,
    isError: query.isError,
    isReady: query.isSuccess
  }
}
