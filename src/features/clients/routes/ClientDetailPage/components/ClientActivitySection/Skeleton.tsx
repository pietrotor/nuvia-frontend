import { SkeletonLine } from '@/components/skeletons'

interface IClientActivitySectionSkeletonProps {
  rows?: number
}

/**
 * The timeline of the ficha: a date column and, next to it, what happened. Same grid as
 * the real list so the rows do not shift sideways when the history lands.
 */
export const ClientActivitySectionSkeleton = ({
  rows = 4
}: IClientActivitySectionSkeletonProps) => (
  <ol className="flex max-w-3xl flex-col divide-y divide-border" aria-hidden>
    {Array.from({ length: rows }).map((_, index) => (
      <li
        key={index}
        className="grid gap-2 py-4 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
      >
        <SkeletonLine className="w-28" delayMs={index * 90} />

        <div className="flex min-w-0 flex-col gap-2">
          <SkeletonLine className="h-3.5 w-44" delayMs={index * 90} />
          <SkeletonLine className="w-2/3" delayMs={index * 90} />
        </div>
      </li>
    ))}
  </ol>
)
