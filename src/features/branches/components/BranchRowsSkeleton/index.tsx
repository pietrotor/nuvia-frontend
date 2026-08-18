import { Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'

interface IBranchRowsSkeletonProps {
  rows?: number
}

/**
 * The divided list that both the team and the services section of a branch render: a name
 * with one line of detail under it, and on the right the status badge with the action
 * that removes it. One placeholder for both, because the row is the same row.
 */
export const BranchRowsSkeleton = ({ rows = 3 }: IBranchRowsSkeletonProps) => (
  <ul className="divide-y divide-border" aria-hidden>
    {Array.from({ length: rows }).map((_, index) => {
      const delayMs = index * 90

      return (
        <li
          key={index}
          className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 flex-col gap-2">
            <SkeletonLine className="h-3.5 w-40" delayMs={delayMs} />
            <SkeletonLine className="w-24" delayMs={delayMs} />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Skeleton
              className="h-5 w-16 rounded-md"
              style={{ animationDelay: `${delayMs}ms` }}
            />
            <Skeleton
              className="h-8 w-20 rounded-md"
              style={{ animationDelay: `${delayMs}ms` }}
            />
          </div>
        </li>
      )
    })}
  </ul>
)
