import { Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'

interface IAppointmentActivitySectionSkeletonProps {
  rows?: number
}

/**
 * The upcoming block while it loads: the heading of a `DetailSection` and the geometry of
 * `AppointmentRow` — date pill, service over time and counterpart, status badge on the
 * right — so the ficha keeps its rhythm instead of showing three grey bars where a list
 * of appointments is about to be.
 */
export const AppointmentActivitySectionSkeleton = ({
  rows = 3
}: IAppointmentActivitySectionSkeletonProps) => (
  <div className="flex flex-col gap-3" aria-hidden>
    <SkeletonLine className="w-24" />

    <ul className="-mx-2 flex flex-col gap-0.5">
      {Array.from({ length: rows }).map((_, index) => {
        const delayMs = index * 90

        return (
          <li
            key={index}
            className="flex w-full items-center gap-3 rounded-lg px-2 py-2"
          >
            <Skeleton
              className="h-10 w-11 shrink-0 rounded-md"
              style={{ animationDelay: `${delayMs}ms` }}
            />

            <span className="flex min-w-0 flex-1 flex-col gap-1.5">
              <SkeletonLine className="h-3.5 w-40" delayMs={delayMs} />
              <SkeletonLine className="w-28" delayMs={delayMs} />
            </span>

            <Skeleton
              className="h-5 w-20 shrink-0 rounded-md"
              style={{ animationDelay: `${delayMs}ms` }}
            />
          </li>
        )
      })}
    </ul>
  </div>
)
