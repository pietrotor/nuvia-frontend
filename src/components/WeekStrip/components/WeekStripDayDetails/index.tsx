import { cn } from '@/utils/cn'

import { TODAY_SEPARATOR } from '../../constants'
import type { IWeekStripDayDetailsProps } from './types'

/**
 * What a day of the strip actually holds. One shape for every case: the day is the
 * heading, and each shift is a value under it — with a branch name in front of it only
 * when there is more than one place to tell apart.
 */
export const WeekStripDayDetails = ({
  dayLabel,
  details,
  closedLabel,
  todayLabel
}: IWeekStripDayDetailsProps) => {
  const showBranchNames = details.length > 1

  return (
    <div className="flex min-w-32 flex-col gap-1.5">
      <p className="flex items-baseline gap-1 text-xs font-semibold text-foreground">
        {dayLabel}
        {todayLabel ? (
          <span className="font-medium text-muted-foreground">
            {TODAY_SEPARATOR}
            {todayLabel}
          </span>
        ) : null}
      </p>

      <div className="flex flex-col gap-1">
        {details.map(detail => (
          <div
            key={detail.label ?? dayLabel}
            className={cn(
              'flex items-baseline gap-4 text-xs',
              showBranchNames ? 'justify-between' : 'justify-start'
            )}
          >
            {showBranchNames ? (
              <span className="truncate text-muted-foreground">
                {detail.label}
              </span>
            ) : null}
            <span
              className={cn(
                'whitespace-nowrap font-medium tabular-nums',
                detail.hours ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {detail.hours
                ? `${detail.hours.start} – ${detail.hours.end}`
                : closedLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
