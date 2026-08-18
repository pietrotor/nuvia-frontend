import { Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'
import { WEEKDAYS } from '@/types/schedule.types'

interface IProfessionalCardSkeletonProps {
  /** Staggers the pulse so a grid of cards does not breathe as one block. */
  delayMs?: number
}

/**
 * The card before it has a person in it. It carries the real anatomy — centred portrait,
 * name, the figure of the day, the week and the footer — because a plain rectangle of the
 * same height tells the eye nothing about what is coming and makes the grid jump when the
 * data lands.
 */
export const ProfessionalCardSkeleton = ({
  delayMs = 0
}: IProfessionalCardSkeletonProps) => {
  const style = { animationDelay: `${delayMs}ms` }

  return (
    <div
      aria-hidden
      className="flex h-full flex-col rounded-lg bg-card px-5 pb-4 pt-7 shadow-surface"
    >
      <Skeleton className="mx-auto size-[5.5rem] rounded-full" style={style} />

      <div className="mt-3.5 flex flex-col items-center gap-2">
        <SkeletonLine className="h-4 w-40" delayMs={delayMs} />
        <SkeletonLine className="w-56" delayMs={delayMs} />
      </div>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <SkeletonLine className="h-2.5 w-10" delayMs={delayMs} />
          <SkeletonLine className="h-4 w-28" delayMs={delayMs} />
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <SkeletonLine className="h-2.5 w-8" delayMs={delayMs} />
          <SkeletonLine className="h-4 w-5" delayMs={delayMs} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <SkeletonLine className="h-2.5 w-14" delayMs={delayMs} />

        <div className="flex items-center gap-0.5">
          {WEEKDAYS.map(day => (
            <Skeleton key={day} className="size-6 rounded-full" style={style} />
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-center gap-3 border-t border-border/70 pt-3">
        <SkeletonLine className="h-5 w-16" delayMs={delayMs} />
        <SkeletonLine className="h-5 w-20" delayMs={delayMs} />
      </div>
    </div>
  )
}
