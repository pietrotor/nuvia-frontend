import { useState } from 'react'

import { AGENT_TRACES_COPY, TRACE_STORY_COPY } from '../../constants'
import type { IJsonBlockProps } from './types'

/** Raw payload stays collapsed: the readable summary is what should be on screen. */
export const JsonBlock = ({ value, label }: IJsonBlockProps) => {
  const [copied, setCopied] = useState(false)
  const text =
    typeof value === 'string' ? value : JSON.stringify(value, null, 2)

  const onCopy = async () => {
    await navigator.clipboard.writeText(text ?? '')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <details className="group rounded-md border border-border/60 bg-muted/30">
      <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs text-muted-foreground">
        <span>{label ?? TRACE_STORY_COPY.showRaw}</span>
        <span
          className="rounded px-2 py-0.5 text-[11px] underline"
          onClick={event => {
            event.preventDefault()
            void onCopy()
          }}
        >
          {copied ? AGENT_TRACES_COPY.copied : AGENT_TRACES_COPY.copyJson}
        </span>
      </summary>
      <pre className="max-h-72 overflow-auto border-t border-border/60 p-3 text-xs whitespace-pre-wrap">
        {text}
      </pre>
    </details>
  )
}
