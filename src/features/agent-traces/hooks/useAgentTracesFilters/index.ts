import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

import {
  CONVERSATION_PARAM,
  SEARCH_PARAM,
  TENANT_PARAM,
  TRACE_PARAM
} from './constants'

/**
 * Selection for the agent-traces debugger lives in the URL so a timeline can be shared
 * or reloaded without losing the tenant / conversation / turn.
 */
export const useAgentTracesFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const tenantId = searchParams.get(TENANT_PARAM) ?? ''
  const search = searchParams.get(SEARCH_PARAM) ?? ''
  const conversationId = searchParams.get(CONVERSATION_PARAM)
  const traceId = searchParams.get(TRACE_PARAM)

  const patch = useCallback(
    (next: {
      tenantId?: string
      search?: string
      conversationId?: string | null
      traceId?: string | null
    }) => {
      setSearchParams(
        current => {
          const params = new URLSearchParams(current)

          if (next.tenantId !== undefined) {
            if (next.tenantId) params.set(TENANT_PARAM, next.tenantId)
            else params.delete(TENANT_PARAM)
          }
          if (next.search !== undefined) {
            const value = next.search.trim()
            if (value) params.set(SEARCH_PARAM, value)
            else params.delete(SEARCH_PARAM)
          }
          if (next.conversationId !== undefined) {
            if (next.conversationId) {
              params.set(CONVERSATION_PARAM, next.conversationId)
            } else {
              params.delete(CONVERSATION_PARAM)
            }
          }
          if (next.traceId !== undefined) {
            if (next.traceId) params.set(TRACE_PARAM, next.traceId)
            else params.delete(TRACE_PARAM)
          }

          return params
        },
        { replace: true }
      )
    },
    [setSearchParams]
  )

  return {
    tenantId,
    search,
    conversationId,
    traceId,
    setTenantId: (value: string) =>
      patch({
        tenantId: value,
        conversationId: null,
        traceId: null
      }),
    setSearch: (value: string) => patch({ search: value }),
    setConversationId: (value: string | null) =>
      patch({ conversationId: value, traceId: null }),
    setTraceId: (value: string | null) => patch({ traceId: value })
  }
}
