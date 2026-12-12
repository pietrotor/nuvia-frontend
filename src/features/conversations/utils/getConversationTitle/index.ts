import type { CountryCode } from 'libphonenumber-js'

import { formatPhoneDisplay } from '@/utils/formatPhoneDisplay'

import { CONVERSATIONS_COPY } from '../../constants'
import type { IConversation } from '../../types'

/**
 * What identifies a conversation in the list: the saved name, or the number when the
 * person writes for the first time and nobody has saved them yet.
 */
export const getConversationTitle = (
  conversation: IConversation,
  businessCountry?: CountryCode
): string => {
  const name = conversation.client?.name?.trim()
  if (name) return name

  const phone = conversation.client?.phoneE164 ?? conversation.clientPhoneE164
  return phone
    ? formatPhoneDisplay(phone, businessCountry)
    : CONVERSATIONS_COPY.unknownContact
}
