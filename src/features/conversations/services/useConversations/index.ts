import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'
import type { PaginatedResponse } from '@/types'

import { CONVERSATIONS_REFETCH_MS } from '../../constants'
import type { IConversation, IConversationsParams } from '../../types'

export const getConversations = async (
  params: IConversationsParams
): Promise<PaginatedResponse<IConversation>> => {
  const response = await apiClient.get<PaginatedResponse<IConversation>>(
    '/conversations',
    { params: { limit: params.limit, offset: params.offset } }
  )
  return response.data
}

interface IUseConversationsOptions {
  params: IConversationsParams
  config?: QueryConfig<typeof getConversations>
}

export const useConversations = ({
  params,
  config
}: IUseConversationsOptions) => {
  return useQuery({
    queryKey: ['conversations', params],
    queryFn: () => getConversations(params),
    placeholderData: keepPreviousData,
    refetchInterval: CONVERSATIONS_REFETCH_MS,
    ...config
  })
}
