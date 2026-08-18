import type { QueryConfig } from '@/lib/react-query'

import type { getTraceThread } from '..'

export interface IGetTraceThreadInput {
  tenantId: string
  conversationId: string
}

export interface IUseTraceThreadOptions {
  tenantId: string
  conversationId: string | null
  config?: QueryConfig<typeof getTraceThread>
}
