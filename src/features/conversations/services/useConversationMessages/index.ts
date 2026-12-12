import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import { MESSAGES_REFETCH_MS } from '../../constants'
import type {
  IConversationMessage,
  IConversationMessagesParams
} from '../../types'

/** The API answers the newest `limit` messages, already ordered oldest-first. */
export const getConversationMessages = async ({
  conversationId,
  limit
}: IConversationMessagesParams): Promise<IConversationMessage[]> => {
  const response = await apiClient.get<IConversationMessage[]>(
    `/conversations/${conversationId}/messages`,
    { params: { limit, offset: 0 } }
  )
  return response.data
}

interface IUseConversationMessagesOptions {
  params: IConversationMessagesParams | null
  config?: QueryConfig<typeof getConversationMessages>
}

export const useConversationMessages = ({
  params,
  config
}: IUseConversationMessagesOptions) => {
  return useQuery({
    queryKey: ['conversation-messages', params?.conversationId, params?.limit],
    queryFn: () => getConversationMessages(params as IConversationMessagesParams),
    enabled: params !== null,
    // Growing the window keeps what is on screen; switching conversation must not show
    // the previous one's messages under the new header.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[1] === params?.conversationId ? previous : undefined,
    refetchInterval: MESSAGES_REFETCH_MS,
    ...config
  })
}
