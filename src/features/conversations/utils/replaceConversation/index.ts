import type { PaginatedResponse } from '@/types'

import type { IConversation } from '../../types'

/**
 * Swaps one conversation inside a cached page for the version the API just answered, so
 * the header and the list flip state right away instead of waiting for the next refetch.
 */
export const replaceConversation = (
  page: PaginatedResponse<IConversation>,
  updated: IConversation
): PaginatedResponse<IConversation> => ({
  ...page,
  data: page.data.map(conversation =>
    conversation.id === updated.id ? updated : conversation
  )
})
