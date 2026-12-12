import { Card, Skeleton } from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'
import { cn } from '@/utils/cn'

import { KEY_FACTS_COLUMNS } from './constants'

interface IKeyFactsCardSkeletonProps {
  count?: number
}

export const KeyFactsCardSkeleton = ({
  count = 3
}: IKeyFactsCardSkeletonProps) => (
  <Card
    className={cn(
      'grid divide-x divide-border overflow-hidden rounded-xl border-0 shadow-surface',
      KEY_FACTS_COLUMNS[count] ?? 'grid-cols-3'
    )}
    aria-hidden
  >
    {Array.from({ length: count }).map((_, index) => {
      const delayMs = index * 90

      return (
        <div
          key={index}
          className="flex items-start gap-3 px-3 py-3.5 sm:px-5 sm:py-4"
        >
          <Skeleton
            className="hidden size-9 shrink-0 rounded-lg sm:block"
            style={{ animationDelay: `${delayMs}ms` }}
          />
          <div className="flex flex-col gap-2">
            <SkeletonLine className="w-20" delayMs={delayMs} />
            <SkeletonLine className="h-6 w-12" delayMs={delayMs} />
            <SkeletonLine className="w-28" delayMs={delayMs} />
          </div>
        </div>
      )
    })}
  </Card>
)
