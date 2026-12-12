import { Card, Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'

interface IDetailPanelSkeletonProps {
  rows: number
}

/** A `DetailPanel` holding a list: the title, then rows with a leading tile. */
export const DetailPanelSkeleton = ({ rows }: IDetailPanelSkeletonProps) => (
  <Card
    className="flex flex-col overflow-hidden rounded-xl border-0 shadow-surface"
    aria-hidden
  >
    <div className="px-5 pb-3 pt-4">
      <SkeletonLine className="h-3.5 w-32" />
    </div>
    <ul className="divide-y divide-border border-t border-border">
      {Array.from({ length: rows }).map((_, index) => {
        const delayMs = index * 90

        return (
          <li key={index} className="flex items-center gap-3 px-5 py-3">
            <Skeleton
              className="size-10 shrink-0 rounded-lg"
              style={{ animationDelay: `${delayMs}ms` }}
            />
            <span className="flex flex-1 flex-col gap-1.5">
              <SkeletonLine className="h-3.5 w-40" delayMs={delayMs} />
              <SkeletonLine className="w-24" delayMs={delayMs} />
            </span>
          </li>
        )
      })}
    </ul>
  </Card>
)
