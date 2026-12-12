import { Alert, Button } from 'design-system-eduno'
import { useEffect, useMemo, useRef } from 'react'

import { CONVERSATIONS_COPY } from '../../constants'
import type { IConversationMessage } from '../../types'
import { formatMessageTime } from '../../utils/formatMessageTime'
import { DaySeparator } from './components/DaySeparator'
import { MessageBubble } from './components/MessageBubble'
import { ConversationThreadSkeleton } from './Skeleton'
import type { IConversationThreadProps } from './types'

/** Pixels from the bottom within which a new message keeps the thread pinned to it. */
const PINNED_THRESHOLD = 96

const kindLabel = (kind: string) =>
  CONVERSATIONS_COPY.messageKind[kind] ?? CONVERSATIONS_COPY.messageKind.other

/**
 * The assistant quotes the message it answers on WhatsApp. Read in order, that quote is
 * the line right above and repeating it is noise: only a reply to something further back
 * needs its context.
 */
const quotedPreviewOf = (
  message: IConversationMessage,
  previous: IConversationMessage | undefined,
  byProviderId: Map<string, IConversationMessage>
): string | null => {
  if (!message.inReplyToProviderMessageId) return null
  if (previous?.providerMessageId === message.inReplyToProviderMessageId) {
    return null
  }

  const quoted = byProviderId.get(message.inReplyToProviderMessageId)
  const kind = message.quotedKind ?? quoted?.kind
  const content = message.quotedContent ?? quoted?.content

  if (content?.trim()) return content
  if (kind) return `(${kindLabel(kind)})`
  return CONVERSATIONS_COPY.quotedUnavailable
}

const previousGroupLast = (
  groups: IConversationThreadProps['groups'],
  group: IConversationThreadProps['groups'][number]
): IConversationMessage | undefined => {
  const previousGroup = groups[groups.indexOf(group) - 1]
  return previousGroup?.messages[previousGroup.messages.length - 1]
}

export const ConversationThread = ({
  conversationId,
  groups,
  timeZone,
  isLoading,
  isError,
  canLoadOlder,
  isLoadingOlder,
  onRetry,
  onLoadOlder
}: IConversationThreadProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const isPinnedRef = useRef(true)
  const lastConversationRef = useRef<string | null>(null)

  const byProviderId = useMemo(
    () =>
      new Map(
        groups
          .flatMap(group => group.messages)
          .map(message => [message.providerMessageId, message])
      ),
    [groups]
  )
  const lastGroup = groups[groups.length - 1]
  const lastMessageId = lastGroup?.messages[lastGroup.messages.length - 1]?.id ?? null

  // Opening a thread lands on the latest message; afterwards a new message only pulls
  // the view down when the reader was already at the bottom, never while reading history.
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const isNewConversation = lastConversationRef.current !== conversationId
    if (isNewConversation || isPinnedRef.current) {
      container.scrollTop = container.scrollHeight
      if (lastMessageId) lastConversationRef.current = conversationId
    }
  }, [conversationId, lastMessageId])

  const handleScroll = () => {
    const container = scrollRef.current
    if (!container) return
    isPinnedRef.current =
      container.scrollHeight - container.scrollTop - container.clientHeight <=
      PINNED_THRESHOLD
  }

  if (isLoading) {
    return (
      <div className="min-h-0 flex-1" aria-busy="true">
        <ConversationThreadSkeleton />
      </div>
    )
  }

  if (isError && groups.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center p-6">
        <Alert variant="destructive">
          <div className="flex flex-col items-start gap-3">
            <span>{CONVERSATIONS_COPY.threadLoadError}</span>
            <Button type="button" size="sm" variant="outline" onClick={onRetry}>
              {CONVERSATIONS_COPY.retry}
            </Button>
          </div>
        </Alert>
      </div>
    )
  }

  if (groups.length === 0) {
    return (
      <p className="flex min-h-0 flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        {CONVERSATIONS_COPY.threadEmpty}
      </p>
    )
  }

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
    >
      {canLoadOlder ? (
        <div className="mb-4 flex justify-center">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            isLoading={isLoadingOlder}
            onClick={onLoadOlder}
          >
            {CONVERSATIONS_COPY.loadOlder}
          </Button>
        </div>
      ) : null}
      <ol aria-label={CONVERSATIONS_COPY.threadLabel} className="flex flex-col gap-2">
        {groups.map(group => (
          <li key={group.key} role="presentation">
            <ol className="flex flex-col gap-2">
              <DaySeparator label={group.label} />
              {group.messages.map((message, index) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  quotedPreview={quotedPreviewOf(
                    message,
                    index > 0
                      ? group.messages[index - 1]
                      : previousGroupLast(groups, group),
                    byProviderId
                  )}
                  timeLabel={formatMessageTime(message.occurredAt, timeZone)}
                />
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  )
}
