import { WEEKDAYS } from '@/types/schedule.types'
import { cn } from '@/utils/cn'
import { WEEKDAY_INITIAL, WEEKDAY_LABEL } from '@/utils/constants/weekdays'
import type { IWeekStripProps } from './types'

/**
 * The week as a shape: seven letters, the ones with a shift in full ink and the closed days
 * almost gone. It answers "¿qué días viene?" at a glance across a whole grid of people,
 * which a sentence like "Lun a Vie 09:00 a 19:00" cannot do.
 *
 * The days are told apart by weight and colour rather than by seven little boxes: filled
 * cells turn the strip into a row of chips that shouts louder than the name of the person
 * above it. Only today is drawn, so the same column lights up on every card and the eye
 * reads the day of the business first. The hours live in the ficha, and every letter says
 * them out loud so nothing depends on reading a shade of grey.
 */
export const WeekStrip = ({
  weeklyHours,
  today,
  closedLabel,
  isMuted = false,
  label,
  className
}: IWeekStripProps) => (
  <ul className={cn('flex items-center gap-0.5', className)} aria-label={label}>
    {WEEKDAYS.map(day => {
      const shift = weeklyHours[day]
      const isToday = day === today

      return (
        <li
          key={day}
          className={cn(
            'grid size-6 place-items-center rounded-full text-[11px] leading-none',
            shift
              ? 'font-semibold text-foreground'
              : 'text-muted-foreground/50',
            isToday && (shift && !isMuted
              ? 'bg-primary text-primary-foreground'
              : 'bg-foreground/[0.07]')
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
