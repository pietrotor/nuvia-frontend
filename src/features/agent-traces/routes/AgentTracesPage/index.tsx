import type { CountryCode } from 'libphonenumber-js'
import { Label, Selector } from 'design-system-eduno'

import { PageHeader } from '@/components/PageHeader'
import { DEFAULT_PHONE_COUNTRY } from '@/utils/phone'

import { ConversationList } from '../../components/ConversationList'
import { ConversationThread } from '../../components/ConversationThread'
import { TraceTimeline } from '../../components/TraceTimeline'
import { AGENT_TRACES_COPY } from '../../constants'
import { useAgentTracesFilters } from '../../hooks/useAgentTracesFilters'
import {
  useTenantsForTraces,
  useTraceDetail,
  useTracedConversations,
  useTraceThread
} from '../../services'

export const AgentTracesPage = () => {
  const tenantsQuery = useTenantsForTraces()
  const {
    tenantId,
    search,
    conversationId,
    traceId,
    setTenantId,
    setSearch,
    setConversationId,
    setTraceId
  } = useAgentTracesFilters()

  const conversationsQuery = useTracedConversations({
    params: {
      tenantId,
      search: search.trim() || undefined,
      limit: 50,
      offset: 0
    }
  })

  const threadQuery = useTraceThread({
    tenantId,
    conversationId
  })

  const detailQuery = useTraceDetail({
    tenantId,
    traceId
  })

  const tenantOptions = (tenantsQuery.data ?? []).map(tenant => ({
    value: tenant.id,
    label: tenant.name
  }))

  const selectedTenant = (tenantsQuery.data ?? []).find(
    tenant => tenant.id === tenantId
  )

  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col gap-4 p-4 md:p-6">
      <PageHeader
        title={AGENT_TRACES_COPY.title}
        description={AGENT_TRACES_COPY.description}
      />

      <div className="max-w-md space-y-2">
        <Label>{AGENT_TRACES_COPY.tenantLabel}</Label>
        <Selector
          options={tenantOptions}
          value={tenantId || undefined}
          placeholder={AGENT_TRACES_COPY.tenantPlaceholder}
          onValueChange={setTenantId}
        />
      </div>

      {tenantId ? (
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden border-y border-border bg-background lg:grid-cols-[250px_minmax(0,340px)_minmax(0,1fr)]">
          <ConversationList
            rows={conversationsQuery.data?.data ?? []}
            selectedId={conversationId}
            search={search}
            onSearchChange={setSearch}
            onSelect={setConversationId}
            isLoading={conversationsQuery.isLoading}
            isError={conversationsQuery.isError}
            onRetry={() => void conversationsQuery.refetch()}
            businessCountry={
              (selectedTenant?.countryCode ??
                DEFAULT_PHONE_COUNTRY) as CountryCode
            }
          />
          <ConversationThread
            empty={!conversationId}
            messages={threadQuery.data?.messages ?? []}
            traces={threadQuery.data?.traces ?? []}
            selectedTraceId={traceId}
            onSelectTrace={setTraceId}
            isLoading={threadQuery.isLoading}
            isError={threadQuery.isError}
            onRetry={() => void threadQuery.refetch()}
          />
          <TraceTimeline
            trace={detailQuery.data}
            isLoading={Boolean(traceId) && detailQuery.isLoading}
            isError={detailQuery.isError}
            onRetry={() => void detailQuery.refetch()}
          />
        </div>
      ) : null}
    </div>
  )
}
