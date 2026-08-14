import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'
import { cn } from '@/utils/cn'
import { WEEKDAY_INITIAL, WEEKDAY_LABEL } from '@/utils/constants/weekdays'

interface IWeekStripProps {
  weeklyHours: TWeeklyHours
  /** The day the business is standing on, marked with the only accent of the strip. */
  today?: TWeekday | null
  closedLabel: string
  /** Drops the accent when the shift is not being offered any more. */
  isMuted?: boolean
  className?: string
}

/**
 * The week as a shape: seven cells, filled on the days there is a shift. It answers
 * "¿qué días viene?" at a glance across a whole grid of people, which a sentence like
 * "Lun a Vie 09:00 a 19:00" cannot do. Today is the single accent, so the same column
 * lights up on every card and the eye reads the day of the business first. The hours live
 * in the ficha, and every cell says them out loud so nothing depends on reading a fill.
 */
export const WeekStrip = ({
  weeklyHours,
  today,
  closedLabel,
  isMuted = false,
  className
}: IWeekStripProps) => (
  <ul className={cn('flex gap-1', className)}>
    {WEEKDAYS.map(day => {
      const shift = weeklyHours[day]
      const isToday = day === today

      return (
        <li
          key={day}
          className={cn(
            'grid size-7 place-items-center rounded-md text-xs',
            shift
              ? 'font-medium text-foreground'
              : 'text-muted-foreground/50',
            shift && (isMuted ? 'bg-muted/60 text-muted-foreground' : 'bg-muted'),
            isToday && !isMuted && shift && 'bg-primary text-primary-foreground',
            isToday && !shift && 'ring-1 ring-inset ring-border'
          )}
        >
          <span aria-hidden>{WEEKDAY_INITIAL[day]}</span>
          <span className="sr-only">
            {`${WEEKDAY_LABEL[day]}: ${
              shift ? `${shift.start} a ${shift.end}` : closedLabel
            }`}
          </span>
        </li>
      )
    })}
  </ul>
)
