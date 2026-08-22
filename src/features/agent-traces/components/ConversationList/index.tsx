import { Alert, Badge, Button, EmptyState, Input } from 'design-system-eduno'

import { PhoneDisplay } from '@/components/PhoneDisplay'

import { AGENT_TRACES_COPY } from '../../constants'
import { ConversationListSkeleton } from './Skeleton'
import type { IConversationListProps } from './types'

export const ConversationList = ({
  rows,
  selectedId,
  search,
  onSearchChange,
  onSelect,
  isLoading,
  isError,
  onRetry,
  businessCountry
}: IConversationListProps) => {
  return (
    <div className="flex h-full flex-col border-r border-border">
      <div className="border-b border-border p-3">
        <Input
          value={search}
          onChange={event => onSearchChange(event.target.value)}
          placeholder={AGENT_TRACES_COPY.searchPlaceholder}
        />
      </div>
      <div className="flex-1 overflow-auto">
        {isLoading ? (
          <div aria-busy="true">
            <ConversationListSkeleton />
          </div>
        ) : null}
        {isError ? (
          <div className="p-3">
            <Alert variant="destructive">
              <div className="flex flex-col items-start gap-3">
                <span>{AGENT_TRACES_COPY.conversationsLoadError}</span>
                <Button type="button" size="sm" variant="outline" onClick={onRetry}>
                  {AGENT_TRACES_COPY.retry}
                </Button>
              </div>
            </Alert>
          </div>
        ) : null}
        {!isLoading && !isError && rows.length === 0 ? (
          <div className="p-4">
            <EmptyState title={AGENT_TRACES_COPY.conversationsEmpty} />
          </div>
        ) : null}
        <ul>
          {rows.map(row => {
            const selected = row.conversation.id === selectedId
            const name =
              row.conversation.client?.name ??
              row.conversation.clientPhoneE164
            return (
              <li key={row.conversation.id}>
                <button
                  type="button"
                  onClick={() => onSelect(row.conversation.id)}
                  className={`flex w-full flex-col gap-1 border-b border-border px-3 py-3 text-left hover:bg-muted/50 ${
                    selected ? 'bg-muted' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{name}</span>
                    {row.errorTurns > 0 ? (
                      <Badge variant="destructive">{row.errorTurns}</Badge>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <PhoneDisplay
                      phoneE164={row.conversation.clientPhoneE164}
                      businessCountry={businessCountry}
                    />
                    <span>
                      {AGENT_TRACES_COPY.turnsLabel(row.turns)}
                      {row.conversation.botPaused
                        ? ` · ${AGENT_TRACES_COPY.botPaused}`
                        : ''}
                    </span>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
