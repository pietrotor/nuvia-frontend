import { Tooltip } from 'design-system-eduno'

import { WEEKDAYS } from '@/types/schedule.types'
import { cn } from '@/utils/cn'
import { WEEKDAY_INITIAL, WEEKDAY_LABEL } from '@/utils/constants/weekdays'

import { WeekStripDayDetails } from './components/WeekStripDayDetails'
import { TOOLTIP_DELAY_MS } from './constants'
import type { IWeekStripProps } from './types'
import { toDayDetails } from './utils/toDayDetails'
import { toDayReading } from './utils/toDayReading'

/**
 * The week as a shape: seven letters, the ones with a shift in full ink and the closed days
 * almost gone. It answers "¿qué días viene?" at a glance across a whole grid of people,
 * which a sentence like "Lun a Vie 09:00 a 19:00" cannot do.
 *
 * The days are told apart by weight and colour rather than by seven little boxes: filled
 * cells turn the strip into a row of chips that shouts louder than the name of the person
 * above it. Only today is drawn, so the same column lights up on every card and the eye
 * reads the day of the business first. Every letter opens the same panel with its hours,
 * one branch or several, and says them out loud so nothing depends on a shade of grey.
 */
export const WeekStrip = ({
  weeklyHours,
  dayDetails,
  today,
  closedLabel,
  todayLabel,
  isMuted = false,
  label,
  className
}: IWeekStripProps) => (
  <ul className={cn('flex items-center gap-0.5', className)} aria-label={label}>
    {WEEKDAYS.map(day => {
      const shift = weeklyHours[day]
      const isToday = day === today
      const details = toDayDetails(day, weeklyHours, dayDetails)

      return (
        <li key={day}>
          <Tooltip
            variant="panel"
            delayDuration={TOOLTIP_DELAY_MS}
            disableHoverableContent
            className="pointer-events-none w-auto"
            content={
              <WeekStripDayDetails
                dayLabel={WEEKDAY_LABEL[day]}
                details={details}
                closedLabel={closedLabel}
                todayLabel={isToday ? todayLabel : undefined}
              />
            }
          >
            <span
              className={cn(
                'grid size-6 cursor-help place-items-center rounded-full text-[11px] leading-none',
                shift
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground/50',
                isToday &&
                  (shift && !isMuted
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-foreground/[0.07]')
              )}
            >
              <span aria-hidden>{WEEKDAY_INITIAL[day]}</span>
              <span className="sr-only">
                {toDayReading(WEEKDAY_LABEL[day], details, closedLabel)}
              </span>
            </span>
          </Tooltip>
        </li>
      )
    })}
  </ul>
)
