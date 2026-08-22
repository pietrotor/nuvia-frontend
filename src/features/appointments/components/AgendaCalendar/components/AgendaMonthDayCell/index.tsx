import { DateTime } from 'luxon'

import { cn } from '@/utils/cn'

import { AGENDA_COPY, APPOINTMENT_STATUS_META } from '../../../../constants'
import type { IAgendaMonthDayCellProps } from './types'

/**
 * A day of the month, read as how full it is.
 *
 * The month is where somebody asks "when am I free next week" and "how did the 17th end
 * up so busy" — never "who is at 15:30", which is a question for the day view one click
 * away. So the cell answers with a number and the mix of colours behind it: the same
 * vocabulary as the legend, at a glance, across five weeks.
 */
export const AgendaMonthDayCell = ({
  label,
  date,
  isOffRange,
  isToday,
  load,
  onOpenDay
}: IAgendaMonthDayCellProps) => {
  const total = load?.total ?? 0
  const spoken = DateTime.fromJSDate(date)
    .setLocale('es')
    .toFormat("cccc d 'de' LLLL")

  return (
    <button
      type="button"
      onClick={onOpenDay}
      aria-label={AGENDA_COPY.monthCell.open(
        spoken,
        total > 0 ? AGENDA_COPY.monthCell.load(total) : AGENDA_COPY.monthCell.empty
      )}
      className={cn(
        'flex size-full flex-col items-start gap-1.5 rounded-lg px-2 py-1.5 text-left transition-colors',
        'hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
        isOffRange && 'opacity-55'
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex size-6 items-center justify-center rounded-full text-sm font-semibold tabular-nums',
          isToday
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground'
        )}
      >
        {label}
      </span>

      {total > 0 && (
        <>
          {/* The day as one bar: length is not the point — proportion is. Reading three
            * yellow tenths on the 17th is what says "there are señas to chase" before any
            * number has been read. */}
          <span
            aria-hidden
            className="flex h-1.5 w-full overflow-hidden rounded-full bg-muted"
          >
            {load?.segments.map(segment => (
              <span
                key={segment.status}
                style={{ flexGrow: segment.count }}
                className={cn(
                  'h-full',
                  APPOINTMENT_STATUS_META[segment.status].accent
                )}
              />
            ))}
          </span>

          <span
            aria-hidden
            className="text-xs tabular-nums text-muted-foreground"
          >
            {AGENDA_COPY.monthCell.load(total)}
          </span>
        </>
      )}
    </button>
  )
}
