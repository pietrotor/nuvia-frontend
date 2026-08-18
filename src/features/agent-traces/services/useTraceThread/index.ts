import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IConversationTraceThread } from '../../types'
import type {
  IGetTraceThreadInput,
  IUseTraceThreadOptions
} from './types'

export const getTraceThread = async (
  input: IGetTraceThreadInput
): Promise<IConversationTraceThread> => {
  const response = await apiClient.get<IConversationTraceThread>(
    `/admin/agent-traces/conversations/${input.conversationId}`,
    { params: { tenantId: input.tenantId } }
  )
  return response.data
}

export const useTraceThread = ({
  tenantId,
  conversationId,
  config
}: IUseTraceThreadOptions) => {
  return useQuery({
    queryKey: ['agent-trace-thread', tenantId, conversationId],
    queryFn: () =>
      getTraceThread({
        tenantId,
        conversationId: conversationId as string
      }),
    enabled: Boolean(tenantId && conversationId),
    refetchInterval: 10_000,
    staleTime: 5_000,
    ...config
  })
}
