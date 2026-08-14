import { useMemo } from 'react'

import { AGENT_PREVIEW_MESSAGES, BUSINESS_CONFIG_COPY } from '../../constants'

import type { IAgentPreviewProps } from './types'

const { preview } = BUSINESS_CONFIG_COPY

/**
 * "Cálido" and "expresivo" mean nothing until you read them together. This bubble turns
 * the three choices above it into the message the client would actually receive, and it
 * updates while she is still deciding.
 */
export const AgentPreview = ({
  agentName,
  tone,
  emojiPolicy
}: IAgentPreviewProps) => {
  const message = AGENT_PREVIEW_MESSAGES[tone][emojiPolicy](agentName)

  const time = useMemo(
    () =>
      new Intl.DateTimeFormat('es-BO', {
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date()),
    []
  )

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-foreground">{preview.title}</p>

      <div className="flex max-w-md flex-col gap-1 rounded-lg rounded-tl-sm bg-muted/60 px-3.5 py-3">
        <p className="text-sm leading-relaxed text-foreground">{message}</p>
        <span className="self-end text-[0.625rem] tabular-nums text-muted-foreground">
          {time}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {preview.note}
      </p>
    </div>
  )
}
