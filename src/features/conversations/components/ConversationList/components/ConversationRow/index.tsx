import { cn } from '@/utils/cn'

import { ATTENTION_DOT, CONVERSATIONS_COPY } from '../../../../constants'
import { ConversationAttentionStateEnum } from '../../../../types'
import type { IConversationRowProps } from './types'

export const ConversationRow = ({
  conversation,
  title,
  timeLabel,
  isSelected,
  onSelect
}: IConversationRowProps) => {
  const isWaiting =
    conversation.attentionState === ConversationAttentionStateEnum.WAITING_HUMAN

  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      aria-current={isSelected ? 'true' : undefined}
      className={cn(
        'flex min-h-14 w-full cursor-pointer flex-col gap-1 px-4 py-3 text-left transition-colors',
        'hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none',
        isSelected && 'bg-muted'
      )}
    >
      <span className="flex items-baseline justify-between gap-3">
        <span
          className={cn(
            'min-w-0 truncate text-sm text-foreground',
            isWaiting ? 'font-semibold' : 'font-medium'
          )}
        >
          {title}
        </span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {timeLabel}
        </span>
      </span>
      <span className="flex items-center gap-2 text-xs">
        <span
          aria-hidden="true"
          className={cn(
            'size-2 shrink-0 rounded-full',
            ATTENTION_DOT[conversation.attentionState]
          )}
        />
        <span
          className={cn(
            'truncate',
            isWaiting ? 'font-medium text-foreground' : 'text-muted-foreground'
          )}
        >
          {CONVERSATIONS_COPY.state[conversation.attentionState]}
        </span>
      </span>
    </button>
  )
}
