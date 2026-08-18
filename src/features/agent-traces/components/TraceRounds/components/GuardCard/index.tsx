import { Badge } from 'design-system-eduno'

import { GUARD_LABELS, TRACE_STORY_COPY } from '../../../../constants'
import type { IGuardCardProps } from './types'

/** Where the model got caught: what it claimed and what the guard did about it. */
export const GuardCard = ({ guard }: IGuardCardProps) => (
  <article className="space-y-2 rounded-md border border-destructive/30 bg-destructive/5 p-3">
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="destructive">{GUARD_LABELS[guard.guard]}</Badge>
      <span className="text-xs">
        {guard.action === 'handoff'
          ? TRACE_STORY_COPY.guardHandoff
          : TRACE_STORY_COPY.guardRetry}
      </span>
    </div>
    <div className="flex flex-wrap gap-1">
      {guard.detected.map(item => (
        <Badge key={item} variant="outline">
          {item}
        </Badge>
      ))}
    </div>
  </article>
)
