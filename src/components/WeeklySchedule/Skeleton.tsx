import { SkeletonLine } from '@/components/skeletons'
import { WEEKDAYS } from '@/types/schedule.types'
import { cn } from '@/utils/cn'

/**
 * Seven days waiting for their hours. Some rows carry the tonal fill of a day with a
 * shift, so the week already reads as a shape and the block does not resize when the real
 * schedule arrives.
 */
export const WeeklyScheduleSkeleton = () => (
  <ul className="flex flex-col gap-1" aria-hidden>
    {WEEKDAYS.map((day, index) => {
      const hasShift = index < 5

      return (
        <li
          key={day}
          className={cn(
            'flex items-center justify-between gap-3 rounded-md px-2.5 py-2',
            hasShift && 'bg-muted/40'
          )}
        >
          <SkeletonLine className="w-16" delayMs={index * 60} />
          <SkeletonLine
            className={hasShift ? 'w-24' : 'w-12'}
            delayMs={index * 60}
          />
        </li>
      )
    })}
  </ul>
)
