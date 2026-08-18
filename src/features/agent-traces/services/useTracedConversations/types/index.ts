import type { QueryConfig } from '@/lib/react-query'

import type { getTracedConversations } from '..'

export interface ITracedConversationsParams {
  tenantId: string
  search?: string
  limit: number
  offset: number
}

export interface IUseTracedConversationsOptions {
  params: ITracedConversationsParams
  config?: QueryConfig<typeof getTracedConversations>
}
