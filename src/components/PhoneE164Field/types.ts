import type { CountryCode } from 'libphonenumber-js'

export interface IPhoneE164FieldProps {
  value: string | null
  onChange: (value: string | null) => void
  defaultCountry?: CountryCode
  disabled?: boolean
  countrySelectorDisabled?: boolean
  error?: string
  label?: string
  required?: boolean
  id?: string
  name?: string
  onBlur?: () => void
}
