import { Badge } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import {
  CULPRIT_LABELS,
  TONE_SURFACE,
  TRACE_STORY_COPY
} from '../../constants'
import { ToneIcon } from '../ToneIcon'
import type { ITraceVerdictProps } from './types'

/** The headline: one sentence saying what happened and who is to blame. */
export const TraceVerdict = ({ verdict }: ITraceVerdictProps) => (
  <section
    className={cn('space-y-3 rounded-lg border p-4', TONE_SURFACE[verdict.tone])}
  >
    <div className="flex items-start gap-3">
      <ToneIcon tone={verdict.tone} className="mt-0.5" />
      <div className="space-y-1">
        <p className="text-sm leading-snug font-semibold">{verdict.title}</p>
        <p className="text-sm text-muted-foreground">{verdict.detail}</p>
      </div>
    </div>

    {verdict.culprit !== 'none' ? (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">
          {TRACE_STORY_COPY.responsibleLabel}
        </span>
        <Badge variant={verdict.tone === 'error' ? 'destructive' : 'warning'}>
          {CULPRIT_LABELS[verdict.culprit]}
        </Badge>
      </div>
    ) : null}

    {verdict.evidence.length > 0 ? (
      <ul className="space-y-1 border-t border-border/60 pt-3">
        {verdict.evidence.map(item => (
          <li key={item} className="text-xs text-foreground/80">
            <span className="mr-2 text-muted-foreground">·</span>
            {item}
          </li>
        ))}
      </ul>
    ) : null}
  </section>
)
