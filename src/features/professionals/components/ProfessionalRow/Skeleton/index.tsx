import { Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'
import { cn } from '@/utils/cn'

import type { IProfessionalRowSkeletonProps } from './types'

/**
 * The row before it has a person in it. It preserves the same responsive anatomy so the
 * roster does not reflow when data arrives.
 */
export const ProfessionalRowSkeleton = ({
  delayMs = 0,
  showBranches = false
}: IProfessionalRowSkeletonProps) => {
  const style = { animationDelay: `${delayMs}ms` }

  return (
    <div
      aria-hidden
      className="grid grid-cols-2 gap-x-4 gap-y-4 px-4 py-5 sm:px-5 2xl:col-span-full 2xl:grid-cols-subgrid 2xl:items-center"
    >
      <div className="col-span-2 flex items-center gap-3 2xl:col-span-1">
        <Skeleton className="size-14 shrink-0 rounded-full" style={style} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <SkeletonLine className="h-4 w-36" delayMs={delayMs} />
          <SkeletonLine className="w-full max-w-52" delayMs={delayMs} />
        </div>
      </div>

      {showBranches ? (
        <div className="flex flex-col items-end gap-2 2xl:items-start">
          <SkeletonLine className="h-2.5 w-16" delayMs={delayMs} />
          <SkeletonLine className="h-4 w-20" delayMs={delayMs} />
        </div>
      ) : null}

      <div
        className={cn(
          'flex flex-col gap-2',
          !showBranches && 'col-span-2 2xl:col-span-1'
        )}
      >
        <SkeletonLine className="h-2.5 w-10" delayMs={delayMs} />
        <SkeletonLine className="h-4 w-28" delayMs={delayMs} />
      </div>

      <div className="col-span-2 flex items-center justify-between gap-3 2xl:col-span-1 2xl:block">
        <SkeletonLine className="h-2.5 w-28" delayMs={delayMs} />
        <SkeletonLine className="mt-0 w-40 2xl:mt-2" delayMs={delayMs} />
      </div>

      <div className="col-span-2 flex items-center justify-end gap-3 2xl:col-span-1">
        <SkeletonLine className="h-5 w-16" delayMs={delayMs} />
        <SkeletonLine className="h-5 w-20" delayMs={delayMs} />
      </div>
    </div>
  )
}
