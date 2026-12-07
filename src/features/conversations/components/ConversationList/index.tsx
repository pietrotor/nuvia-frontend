import {
  Alert,
  Button,
  EmptyState,
  Tabs,
  TabsList,
  TabsTrigger
} from 'design-system-eduno'

import { CONVERSATIONS_COPY } from '../../constants'
import type { TConversationFilter } from '../../types'
import { formatConversationTime } from '../../utils/formatConversationTime'
import { getConversationTitle } from '../../utils/getConversationTitle'
import { ConversationRow } from './components/ConversationRow'
import { ConversationListSkeleton } from './Skeleton'
import type { IConversationListProps } from './types'

export const ConversationList = ({
  conversations,
  selectedId,
  filter,
  attentionCount,
  isLoading,
  isError,
  isEmpty,
  canLoadMore,
  isLoadingMore,
  timeZone,
  businessCountry,
  onFilterChange,
  onSelect,
  onLoadMore,
  onRetry
}: IConversationListProps) => {
  const renderBody = () => {
    if (isLoading) return <ConversationListSkeleton />

    if (isError && conversations.length === 0) {
      return (
        <div className="p-4">
          <Alert variant="destructive">
            <div className="flex flex-col items-start gap-3">
              <span>{CONVERSATIONS_COPY.loadError}</span>
              <Button type="button" size="sm" variant="outline" onClick={onRetry}>
                {CONVERSATIONS_COPY.retry}
              </Button>
            </div>
          </Alert>
        </div>
      )
    }

    if (isEmpty) {
      return (
        <EmptyState
          className="p-6"
          title={CONVERSATIONS_COPY.emptyTitle}
          description={CONVERSATIONS_COPY.emptyDescription}
        />
      )
    }

    if (conversations.length === 0) {
      return (
        <EmptyState
          className="p-6"
          title={CONVERSATIONS_COPY.emptyAttentionTitle}
          description={CONVERSATIONS_COPY.emptyAttentionDescription}
        />
      )
    }

    return (
      <>
        <ul
          aria-label={CONVERSATIONS_COPY.listLabel}
          className="divide-y divide-border/70"
        >
          {conversations.map(conversation => (
            <li key={conversation.id}>
              <ConversationRow
                conversation={conversation}
                title={getConversationTitle(conversation, businessCountry)}
                timeLabel={formatConversationTime(
                  conversation.lastActivityAt,
                  timeZone
                )}
                isSelected={conversation.id === selectedId}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
        {canLoadMore ? (
          <div className="p-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              fullWidth
              isLoading={isLoadingMore}
              onClick={onLoadMore}
            >
              {CONVERSATIONS_COPY.loadMore}
            </Button>
          </div>
        ) : null}
      </>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-4 py-3">
        <Tabs
          value={filter}
          onValueChange={value => onFilterChange(value as TConversationFilter)}
        >
          <TabsList variant="pill" aria-label={CONVERSATIONS_COPY.filterLabel}>
            <TabsTrigger value="all">{CONVERSATIONS_COPY.filterAll}</TabsTrigger>
            <TabsTrigger value="attention">
              {CONVERSATIONS_COPY.filterAttention}
              {attentionCount > 0 ? (
                <span className="ml-1.5 tabular-nums">{attentionCount}</span>
              ) : null}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">{renderBody()}</div>
    </div>
  )
}
