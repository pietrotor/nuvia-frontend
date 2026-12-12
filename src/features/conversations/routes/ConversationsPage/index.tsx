import { EmptyState } from 'design-system-eduno'

import { PageHeader } from '@/components/PageHeader'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { cn } from '@/utils/cn'

import {
  ConversationComposer,
  ConversationHeader,
  ConversationList,
  ConversationThread
} from '../../components'
import { CONVERSATIONS_COPY } from '../../constants'
import { useConversationActions } from '../../hooks/useConversationActions'
import { useConversationsView } from '../../hooks/useConversationsView'
import { useConversationThread } from '../../hooks/useConversationThread'
import { ConversationAttentionStateEnum } from '../../types'
import { getConversationTitle } from '../../utils/getConversationTitle'

export const ConversationsPage = () => {
  const { countryCode } = useBusinessCountry()
  const view = useConversationsView()
  const thread = useConversationThread(view.selectedId)
  const actions = useConversationActions(view.selectedId)

  const isOpen = view.selectedId !== null
  const title = view.selected
    ? getConversationTitle(view.selected, countryCode)
    : CONVERSATIONS_COPY.conversationFallback
  // An unknown state is treated as active: sending pauses the assistant either way.
  const isAiActive = view.selected
    ? view.selected.attentionState === ConversationAttentionStateEnum.AI_ACTIVE
    : true

  return (
    <div className="flex min-h-0 flex-1 flex-col p-4 md:p-0">
      {/* On a phone the open thread takes the whole screen. */}
      <div className={cn(isOpen && 'hidden lg:block')}>
        <PageHeader
          title={CONVERSATIONS_COPY.title}
          description={CONVERSATIONS_COPY.description}
        />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden rounded-xl bg-card shadow-surface lg:grid-cols-[22rem_minmax(0,1fr)]">
        <section
          aria-label={CONVERSATIONS_COPY.listLabel}
          className={cn(
            'min-h-0 flex-col lg:flex lg:border-r lg:border-border/70',
            isOpen ? 'hidden' : 'flex'
          )}
        >
          <ConversationList
            conversations={view.conversations}
            selectedId={view.selectedId}
            filter={view.filter}
            attentionCount={view.attentionCount}
            isLoading={view.isLoading}
            isError={view.isError}
            isEmpty={view.isEmpty}
            canLoadMore={view.canLoadMore}
            isLoadingMore={view.isFetching}
            timeZone={thread.timeZone}
            businessCountry={countryCode}
            onFilterChange={view.changeFilter}
            onSelect={view.selectConversation}
            onLoadMore={view.loadMore}
            onRetry={() => void view.refetch()}
          />
        </section>

        <section
          className={cn(
            'min-h-0 min-w-0 flex-col lg:flex',
            isOpen ? 'flex' : 'hidden'
          )}
        >
          {view.selectedId ? (
            <>
              <ConversationHeader
                conversation={view.selected}
                title={title}
                businessCountry={countryCode}
                isPausing={actions.isPausing}
                isResuming={actions.isResuming}
                onBack={view.clearSelection}
                onPause={() => void actions.pause()}
                onResume={() => void actions.resume()}
              />
              <ConversationThread
                conversationId={view.selectedId}
                groups={thread.groups}
                timeZone={thread.timeZone}
                isLoading={thread.isLoading}
                isError={thread.isError}
                canLoadOlder={thread.canLoadOlder}
                isLoadingOlder={thread.isFetching}
                onRetry={() => void thread.refetch()}
                onLoadOlder={thread.loadOlder}
              />
              <ConversationComposer
                conversationId={view.selectedId}
                isAiActive={isAiActive}
                isSending={actions.isSending}
                onSend={actions.send}
              />
            </>
          ) : (
            <div className="flex min-h-0 flex-1 items-center justify-center p-6">
              <EmptyState
                title={CONVERSATIONS_COPY.noSelectionTitle}
                description={CONVERSATIONS_COPY.noSelectionDescription}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
