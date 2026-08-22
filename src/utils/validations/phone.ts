import { MESSAGE_VALIDATION_ERRORS } from './messages'

export const validateRequiredPhoneE164 = (
  value: string | null | undefined
): true | string => {
  if (!value) return MESSAGE_VALIDATION_ERRORS.invalidPhone
  return true
}
