import { Button, Textarea } from 'design-system-eduno'
import { useState, type FormEvent, type KeyboardEvent } from 'react'

import { CONVERSATIONS_COPY, MANUAL_MESSAGE_MAX_LENGTH } from '../../constants'
import type { IConversationComposerProps } from './types'

export const ConversationComposer = ({
  conversationId,
  isAiActive,
  isSending,
  onSend
}: IConversationComposerProps) => {
  // The draft belongs to one conversation: keyed state drops it on switch without an effect.
  const [draft, setDraft] = useState({ conversationId, text: '' })
  const text = draft.conversationId === conversationId ? draft.text : ''
  const canSend = text.trim().length > 0 && !isSending

  const submit = async () => {
    if (!canSend) return
    const sent = await onSend(text.trim())
    if (sent) setDraft({ conversationId, text: '' })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    void submit()
  }

  // Enter writes a new line (it is the only way to on a phone); Ctrl/Cmd+Enter sends.
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      void submit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 border-t border-border/70 p-4"
    >
      <Textarea
        aria-label={CONVERSATIONS_COPY.composer.label}
        placeholder={CONVERSATIONS_COPY.composer.placeholder}
        value={text}
        rows={2}
        maxLength={MANUAL_MESSAGE_MAX_LENGTH}
        disabled={isSending}
        onChange={event =>
          setDraft({ conversationId, text: event.target.value })
        }
        onKeyDown={handleKeyDown}
        className="max-h-40 resize-none"
      />
      <div className="flex items-end justify-between gap-4">
        <p className="text-xs text-pretty text-muted-foreground">
          {isAiActive
            ? CONVERSATIONS_COPY.composer.hintActive
            : CONVERSATIONS_COPY.composer.hintPaused}
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-xs tabular-nums text-muted-foreground">
            {text.length}/{MANUAL_MESSAGE_MAX_LENGTH}
          </span>
          <Button type="submit" size="sm" disabled={!canSend} isLoading={isSending}>
            {CONVERSATIONS_COPY.composer.send}
          </Button>
        </div>
      </div>
    </form>
  )
}
