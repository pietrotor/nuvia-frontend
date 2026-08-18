import { Skeleton } from 'design-system-eduno'

import { SkeletonLine, SkeletonText } from '@/components/skeletons'

/**
 * The trace panel while a turn loads: the outcome badge and its meta line over the rule,
 * the verdict card, the story, and the two collapsed sections that follow. Reading top
 * down is the point of this screen, so the placeholder keeps that order.
 */
export const TraceTimelineSkeleton = () => (
  <div className="flex h-full flex-col gap-5 overflow-hidden p-4 md:p-5" aria-hidden>
    <header className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
      <Skeleton className="h-5 w-24 rounded-md" />
      <SkeletonLine className="w-40" delayMs={60} />
    </header>

    <section className="flex flex-col gap-3 rounded-lg border border-border bg-muted/30 p-4">
      <div className="flex items-start gap-3">
        <Skeleton className="mt-0.5 size-4 shrink-0 rounded-full" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <SkeletonLine className="h-3.5 w-1/2" />
          <SkeletonText lines={2} delayMs={60} />
        </div>
      </div>
    </section>

    <section className="flex flex-col gap-3">
      <SkeletonLine className="h-2.5 w-20" />
      <SkeletonText lines={3} delayMs={120} />
    </section>

    {[0, 1].map(index => (
      <section key={index} className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <SkeletonLine className="h-2.5 w-24" delayMs={index * 90} />
          <SkeletonLine className="w-16" delayMs={index * 90} />
        </div>
      </section>
    ))}
  </div>
)
