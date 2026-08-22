import type { CountryCode } from 'libphonenumber-js'

import type { IAgentTracedConversation } from '../../../types'

export interface IConversationListProps {
  rows: IAgentTracedConversation[]
  selectedId: string | null
  search: string
  onSearchChange: (value: string) => void
  onSelect: (conversationId: string) => void
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  businessCountry: CountryCode
}
