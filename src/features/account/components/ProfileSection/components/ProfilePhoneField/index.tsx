import { Controller } from 'react-hook-form'

import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'

import { ACCOUNT_COPY } from '../../../../constants'

import type { IProfilePhoneFieldProps } from './types'

/**
 * Its own component so the business country is only asked for by someone who has a
 * business: a superadmin never mounts it.
 */
export const ProfilePhoneField = ({
  control,
  disabled
}: IProfilePhoneFieldProps) => {
  const { countryCode, isReady } = useBusinessCountry()

  return (
    <Controller
      control={control}
      name="phone"
      render={({ field }) => {
        const isBlocked = !isReady && !field.value

        return (
          <PhoneE164Field
            id="account-phone"
            label={ACCOUNT_COPY.profile.phone}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            defaultCountry={countryCode}
            disabled={disabled || isBlocked}
            countrySelectorDisabled={isBlocked}
          />
        )
      }}
    />
  )
}
