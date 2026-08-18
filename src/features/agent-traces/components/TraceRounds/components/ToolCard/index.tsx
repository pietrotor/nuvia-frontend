import { Wrench } from 'design-system-eduno'

import { TRACE_STORY_COPY } from '../../../../constants'
import { formatDuration } from '../../../../utils/formatDuration'
import { parseToolArguments } from '../../../../utils/parseToolArguments'
import { JsonBlock } from '../../../JsonBlock'
import { ToolStatusBadge } from '../../../ToolStatusBadge'
import type { IToolCardProps } from './types'

/** Qué le pidió el modelo a la herramienta y qué le contestó, sin abrir JSON. */
export const ToolCard = ({ tool }: IToolCardProps) => {
  const entries = parseToolArguments(tool.arguments)

  return (
    <article className="space-y-2 rounded-md border border-border/60 bg-muted/20 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <Wrench className="size-4 text-muted-foreground" />
        <span className="font-mono text-sm">{tool.name}</span>
        <ToolStatusBadge status={tool.status} />
        <span className="text-xs text-muted-foreground">
          {formatDuration(tool.latencyMs)}
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-xs text-muted-foreground">
          {TRACE_STORY_COPY.toolArguments}
        </p>
        {entries === null ? (
          <JsonBlock value={tool.arguments} />
        ) : entries.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            {TRACE_STORY_COPY.emptyArguments}
          </p>
        ) : (
          <dl className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs">
            {entries.map(entry => (
              <div key={entry.key} className="contents">
                <dt className="truncate font-mono text-muted-foreground">
                  {entry.key}
                </dt>
                <dd className="break-words">{entry.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-xs text-muted-foreground">
          {TRACE_STORY_COPY.toolResult}
        </p>
        <p className="text-sm">{tool.summary}</p>
        {tool.error ? (
          <p className="text-sm text-destructive">
            {TRACE_STORY_COPY.toolError}: {tool.error}
          </p>
        ) : null}
        {tool.nextActions && tool.nextActions.length > 0 ? (
          <>
            <p className="text-xs text-muted-foreground">
              {TRACE_STORY_COPY.toolNextActions}
            </p>
            <ul className="list-disc pl-5 text-xs">
              {tool.nextActions.map(action => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </>
        ) : null}
        {tool.data !== undefined ? <JsonBlock value={tool.data} /> : null}
        {tool.truncated ? (
          <p className="text-xs text-muted-foreground">
            {TRACE_STORY_COPY.truncated}
          </p>
        ) : null}
      </div>
    </article>
  )
}
