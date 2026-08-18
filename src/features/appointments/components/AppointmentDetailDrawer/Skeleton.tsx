import { Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'

const ROWS = 4

/**
 * The drawer of an appointment while it is fetched. Status pill on top, then the rows of
 * `DetailRow` — icon, small label, the value under it — and the actions at the foot.
 */
export const AppointmentDetailDrawerSkeleton = () => (
  <div className="flex flex-col gap-5" aria-hidden>
    <Skeleton className="h-6 w-24 rounded-full" />

    <div className="flex flex-col gap-4">
      {Array.from({ length: ROWS }).map((_, index) => {
        const delayMs = index * 90

        return (
          <div key={index} className="flex items-start gap-3">
            <Skeleton
              className="mt-0.5 size-4 shrink-0 rounded-sm"
              style={{ animationDelay: `${delayMs}ms` }}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <SkeletonLine className="h-2.5 w-16" delayMs={delayMs} />
              <SkeletonLine className="h-3.5 w-44" delayMs={delayMs} />
            </div>
          </div>
        )
      })}
    </div>

    <div className="flex gap-2 pt-1">
      <Skeleton className="h-9 flex-1 rounded-md" />
      <Skeleton className="h-9 flex-1 rounded-md" />
    </div>
  </div>
)
