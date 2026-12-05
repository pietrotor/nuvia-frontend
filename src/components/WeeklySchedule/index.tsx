import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'
import { cn } from '@/utils/cn'
import { WEEKDAY_LABEL } from '@/utils/constants/weekdays'

interface IWeeklyScheduleProps {
  weeklyHours: TWeeklyHours
  closedLabel: string
  /** Marks the business's current day, so the week is read from where it stands. */
  today?: TWeekday
  todayLabel?: string
}

/**
 * The week day by day. `formatWeeklyHours` collapses it into one sentence for a table
 * cell, which stops being readable the moment two days differ — on a ficha there is room
 * to answer "¿qué día trabaja?" without parsing a range, and the days with a shift carry
 * a tonal fill so the week reads as a shape before it reads as text.
 */
export const WeeklySchedule = ({
  weeklyHours,
  closedLabel,
  today,
  todayLabel
}: IWeeklyScheduleProps) => (
  <ul className="flex flex-col gap-1">
    {WEEKDAYS.map(day => {
      const shift = weeklyHours[day]
      const isToday = day === today

      return (
        <li
          key={day}
          className={cn(
            'flex items-baseline justify-between gap-3 rounded-md px-2.5 py-1.5 text-sm',
            isToday
              ? 'bg-primary/10 ring-1 ring-inset ring-primary/20'
              : shift
                ? 'bg-muted/40'
                : null
          )}
        >
          <span
            className={cn(
              'flex items-baseline gap-2',
              shift ? 'font-medium text-foreground' : 'text-muted-foreground/70'
            )}
          >
            {WEEKDAY_LABEL[day]}
            {isToday && todayLabel ? (
              <span className="text-xs font-medium text-primary">
                {todayLabel}
              </span>
            ) : null}
          </span>
          <span
            className={cn(
              'shrink-0 tabular-nums',
              isToday && shift
                ? 'font-medium text-foreground'
                : shift
                  ? 'text-muted-foreground'
                  : 'text-muted-foreground/60'
            )}
          >
            {shift ? `${shift.start} – ${shift.end}` : closedLabel}
          </span>
        </li>
      )
    })}
  </ul>
)
