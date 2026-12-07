import type { CountryCode } from 'libphonenumber-js'

import type { IConversation, TConversationFilter } from '../../../types'

export interface IConversationListProps {
  conversations: IConversation[]
  selectedId: string | null
  filter: TConversationFilter
  attentionCount: number
  isLoading: boolean
  isError: boolean
  isEmpty: boolean
  canLoadMore: boolean
  isLoadingMore: boolean
  timeZone: string
  businessCountry: CountryCode
  onFilterChange: (filter: TConversationFilter) => void
  onSelect: (id: string) => void
  onLoadMore: () => void
  onRetry: () => void
}
