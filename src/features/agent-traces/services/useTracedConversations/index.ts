import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import type { PaginatedResponse } from '@/types'

import type { IAgentTracedConversation } from '../../types'
import type {
  ITracedConversationsParams,
  IUseTracedConversationsOptions
} from './types'

export const getTracedConversations = async (
  params: ITracedConversationsParams
): Promise<PaginatedResponse<IAgentTracedConversation>> => {
  const response = await apiClient.get<
    PaginatedResponse<IAgentTracedConversation>
  >('/admin/agent-traces/conversations', {
    params: {
      tenantId: params.tenantId,
      limit: params.limit,
      offset: params.offset,
      ...(params.search ? { search: params.search } : {})
    }
  })
  return response.data
}

export const useTracedConversations = ({
  params,
  config
}: IUseTracedConversationsOptions) => {
  return useQuery({
    queryKey: ['agent-traces', params.tenantId, params],
    queryFn: () => getTracedConversations(params),
    enabled: Boolean(params.tenantId),
    placeholderData: keepPreviousData,
    refetchInterval: 10_000,
    staleTime: 5_000,
    ...config
  })
}
