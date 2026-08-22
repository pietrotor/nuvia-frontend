import type { CountryCode } from 'libphonenumber-js'

import { CountryFlag } from '@/components/CountryFlag'
import { cn } from '@/utils/cn'
import { describePhoneDisplay } from '@/utils/formatPhoneDisplay'
import { findPhoneCountry } from '@/utils/phone'

interface IPhoneDisplayProps {
  phoneE164: string | null | undefined
  businessCountry?: CountryCode
  className?: string
}

/**
 * Single way of painting a stored number. The flag only appears for numbers outside the
 * business country: that is the case where the international prefix alone is easy to skim
 * past, while a flag next to every local number would be pure noise.
 */
export const PhoneDisplay = ({
  phoneE164,
  businessCountry,
  className
}: IPhoneDisplayProps) => {
  const { text, country, isForeign } = describePhoneDisplay(
    phoneE164,
    businessCountry
  )

  if (!isForeign) {
    return <span className={cn('tabular-nums', className)}>{text}</span>
  }

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <CountryFlag countryCode={country} title={findPhoneCountry(country)?.name} />
      <span className="tabular-nums">{text}</span>
    </span>
  )
}
