import { Alert, Button, EmptyState } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import { AGENT_TRACES_COPY, TONE_DOT, TURN_CHIP_COPY } from '../../constants'
import { formatDuration } from '../../utils/formatDuration'
import { summarizeTurnLabel } from '../../utils/summarizeTurnLabel'
import { summarizeTurnTone } from '../../utils/summarizeTurnTone'
import { ConversationThreadSkeleton } from './Skeleton'
import type { IConversationThreadProps } from './types'

export const ConversationThread = ({
  messages,
  traces,
  selectedTraceId,
  onSelectTrace,
  isLoading,
  isError,
  onRetry,
  empty
}: IConversationThreadProps) => {
  if (empty) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <EmptyState title={AGENT_TRACES_COPY.threadEmpty} />
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="h-full" aria-busy="true">
        <ConversationThreadSkeleton />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <Alert variant="destructive">
          <div className="flex flex-col items-start gap-3">
            <span>{AGENT_TRACES_COPY.threadLoadError}</span>
            <Button type="button" size="sm" variant="outline" onClick={onRetry}>
              {AGENT_TRACES_COPY.retry}
            </Button>
          </div>
        </Alert>
      </div>
    )
  }

  const traceByTrigger = new Map(
    traces.map(trace => [trace.triggerProviderMessageId, trace])
  )
  const traceByOutboundReply = new Map(
    messages
      .filter(
        message =>
          message.direction === 'outbound' &&
          message.inReplyToProviderMessageId
      )
      .flatMap(message => {
        const trace = traceByTrigger.get(
          message.inReplyToProviderMessageId as string
        )
        return trace ? [[message.id, trace] as const] : []
      })
  )

  return (
    <div className="flex h-full flex-col overflow-auto border-r border-border p-4">
      <ol className="space-y-4">
        {messages.map(message => {
          const isInbound = message.direction === 'inbound'
          const linkedTrace =
            (!isInbound ? traceByOutboundReply.get(message.id) : undefined) ??
            (isInbound
              ? traceByTrigger.get(message.providerMessageId)
              : undefined)

          return (
            <li
              key={message.id}
              className={cn(
                'flex flex-col gap-1',
                isInbound ? 'items-start' : 'items-end'
              )}
            >
              <div
                className={cn(
                  'max-w-[85%] space-y-1 rounded-2xl px-3 py-2 text-sm',
                  isInbound
                    ? 'bg-muted text-foreground'
                    : 'bg-primary text-primary-foreground'
                )}
              >
                <p className="text-[10px] uppercase opacity-70">
                  {isInbound
                    ? AGENT_TRACES_COPY.inbound
                    : AGENT_TRACES_COPY.outbound}
                </p>
                <p className="whitespace-pre-wrap">
                  {message.content ?? `(${message.kind})`}
                </p>
              </div>

              {linkedTrace ? (
                <button
                  type="button"
                  onClick={() => onSelectTrace(linkedTrace.id)}
                  aria-pressed={selectedTraceId === linkedTrace.id}
                  className={cn(
                    'flex max-w-[85%] flex-wrap items-center gap-2 rounded-md border px-2 py-1 text-left text-xs',
                    selectedTraceId === linkedTrace.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-muted'
                  )}
                >
                  <span
                    className={cn(
                      'size-2 shrink-0 rounded-full',
                      TONE_DOT[summarizeTurnTone(linkedTrace)]
                    )}
                  />
                  <span className="font-medium">
                    {summarizeTurnLabel(linkedTrace)}
                  </span>
                  <span className="text-muted-foreground">
                    {linkedTrace.toolCalls} tools ·{' '}
                    {formatDuration(linkedTrace.durationMs)}
                  </span>
                  <span className="text-primary underline">
                    {TURN_CHIP_COPY.openTrace}
                  </span>
                </button>
              ) : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
