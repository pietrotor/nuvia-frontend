import { cn } from '@/utils/cn'

import { CONVERSATIONS_COPY } from '../../../../constants'
import type { IMessageBubbleProps } from './types'

const kindLabel = (kind: string) =>
  CONVERSATIONS_COPY.messageKind[kind] ?? CONVERSATIONS_COPY.messageKind.other

export const MessageBubble = ({
  message,
  quotedPreview,
  timeLabel
}: IMessageBubbleProps) => {
  const isInbound = message.direction === 'inbound'
  const hasText = Boolean(message.content?.trim())

  return (
    <li className={cn('flex', isInbound ? 'justify-start' : 'justify-end')}>
      <div
        className={cn(
          'flex min-w-0 max-w-[85%] flex-col gap-1 rounded-2xl px-3 py-2 text-sm text-foreground sm:max-w-[75%]',
          isInbound ? 'bg-muted' : 'bg-primary/10'
        )}
      >
        <span className="sr-only">
          {isInbound ? CONVERSATIONS_COPY.inbound : CONVERSATIONS_COPY.outbound}
        </span>
        {quotedPreview !== null ? (
          <blockquote className="min-w-0 border-l-2 border-primary/40 py-0.5 pl-2 text-xs">
            <p className="font-medium text-muted-foreground">
              {CONVERSATIONS_COPY.quotedMessage}
            </p>
            <p className="line-clamp-2 break-words text-pretty text-muted-foreground">
              {quotedPreview}
            </p>
          </blockquote>
        ) : null}
        <p
          className={cn(
            'break-words whitespace-pre-wrap text-pretty',
            !hasText && 'italic text-muted-foreground'
          )}
        >
          {hasText ? message.content : `(${kindLabel(message.kind)})`}
        </p>
        <span className="self-end text-xs tabular-nums text-muted-foreground">
          {timeLabel}
        </span>
      </div>
    </li>
  )
}
