import type { CountryCode } from 'libphonenumber-js'

import type { IConversation } from '../../../types'

export interface IConversationHeaderProps {
  /** Null while the conversation is not part of the loaded list (e.g. an old deep link). */
  conversation: IConversation | null
  title: string
  businessCountry: CountryCode
  isPausing: boolean
  isResuming: boolean
  onBack: () => void
  onPause: () => void
  onResume: () => void
}
