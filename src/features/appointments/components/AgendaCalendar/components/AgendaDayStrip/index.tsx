import { DateTime } from 'luxon'

import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../constants'
import type { IAgendaDayStripProps } from './types'

const DAYS_IN_WEEK = 7

/**
 * The week of the day on screen, as seven taps. On a phone the day view is the one that
 * gets used, and "¿y mañana?" should not cost opening a popover, finding the cell and
 * hitting it — three precise taps to move one day.
 *
 * Follows the language of `WeekStrip`: the days are told apart by weight and colour rather
 * than by seven filled boxes, and only the day being shown is painted. Every button says
 * its full date out loud, so nothing depends on reading a letter or a shade of grey.
 */
export const AgendaDayStrip = ({
  date,
  today,
  onSelect,
  className
}: IAgendaDayStripProps) => {
  const shown = DateTime.fromJSDate(date).setLocale('es')
  const now = DateTime.fromJSDate(today).setLocale('es')
  const start = shown.startOf('week')

  return (
    <ul
      aria-label={AGENDA_COPY.daysStripLabel}
      className={cn('flex items-stretch gap-1', className)}
    >
      {Array.from({ length: DAYS_IN_WEEK }, (_, index) =>
        start.plus({ days: index })
      ).map(day => {
        const isShown = day.hasSame(shown, 'day')
        const isToday = day.hasSame(now, 'day')

        return (
          <li key={day.toISODate()} className="flex-1">
            <button
              type="button"
              aria-current={isShown ? 'date' : undefined}
              onClick={() => onSelect(day.toJSDate())}
              className={cn(
                'flex h-12 w-full flex-col items-center justify-center gap-0.5 rounded-lg transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isShown
                  ? 'bg-primary text-primary-foreground'
                  : cn(
                      'hover:bg-muted',
                      isToday
                        ? 'font-semibold text-primary'
                        : 'text-foreground'
                    )
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'text-[10px] uppercase leading-none tracking-wide',
                  isShown ? 'text-primary-foreground/80' : 'text-muted-foreground'
                )}
              >
                {day.toFormat('ccccc')}
              </span>
              <span
                aria-hidden
                className="text-sm font-semibold leading-none tabular-nums"
              >
                {day.day}
              </span>
              <span className="sr-only">
                {day.toFormat("cccc d 'de' LLLL")}
                {isToday ? `, ${AGENDA_COPY.today}` : ''}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
