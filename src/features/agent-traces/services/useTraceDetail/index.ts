import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IAgentTraceDetail } from '../../types'
import type {
  IGetTraceDetailInput,
  IUseTraceDetailOptions
} from './types'

export const getTraceDetail = async (
  input: IGetTraceDetailInput
): Promise<IAgentTraceDetail> => {
  const response = await apiClient.get<IAgentTraceDetail>(
    `/admin/agent-traces/${input.traceId}`,
    { params: { tenantId: input.tenantId } }
  )
  return response.data
}

export const useTraceDetail = ({
  tenantId,
  traceId,
  config
}: IUseTraceDetailOptions) => {
  return useQuery({
    queryKey: ['agent-trace', tenantId, traceId],
    queryFn: () =>
      getTraceDetail({
        tenantId,
        traceId: traceId as string
      }),
    enabled: Boolean(tenantId && traceId),
    staleTime: 5_000,
    ...config
  })
}
