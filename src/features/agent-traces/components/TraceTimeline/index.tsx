import { Alert, Button, EmptyState } from 'design-system-eduno'

import { AGENT_TRACES_COPY } from '../../constants'
import { TraceDetailView } from './components/TraceDetailView'
import { TraceTimelineSkeleton } from './Skeleton'
import type { ITraceTimelineProps } from './types'

export const TraceTimeline = ({
  trace,
  isLoading,
  isError,
  onRetry
}: ITraceTimelineProps) => {
  if (isLoading) {
    return (
      <div className="h-full" aria-busy="true">
        <TraceTimelineSkeleton />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <Alert variant="destructive">
          <div className="flex flex-col items-start gap-3">
            <span>{AGENT_TRACES_COPY.timelineLoadError}</span>
            <Button type="button" size="sm" variant="outline" onClick={onRetry}>
              {AGENT_TRACES_COPY.retry}
            </Button>
          </div>
        </Alert>
      </div>
    )
  }

  if (!trace) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <EmptyState title={AGENT_TRACES_COPY.timelineEmpty} />
      </div>
    )
  }

  // Remount per trace so the open/closed sections reset when another turn is picked.
  return <TraceDetailView key={trace.id} trace={trace} />
}
