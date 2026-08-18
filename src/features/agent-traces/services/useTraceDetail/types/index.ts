import type { QueryConfig } from '@/lib/react-query'

import type { getTraceDetail } from '..'

export interface IGetTraceDetailInput {
  tenantId: string
  traceId: string
}

export interface IUseTraceDetailOptions {
  tenantId: string
  traceId: string | null
  config?: QueryConfig<typeof getTraceDetail>
}
