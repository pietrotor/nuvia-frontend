import { DateTime } from 'luxon'
import type { HeaderProps } from 'react-big-calendar'

import { cn } from '@/utils/cn'

interface IAgendaDayHeaderProps extends HeaderProps {
  /** Today at the salon. The clock of the device is not the one the shift runs on. */
  getNow: () => Date
}

export const AgendaDayHeader = ({ date, getNow }: IAgendaDayHeaderProps) => {
  const day = DateTime.fromJSDate(date).setLocale('es')
  const isToday = day.hasSame(DateTime.fromJSDate(getNow()), 'day')

  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {day.toFormat('ccc')}
      </span>
      <span
        className={cn(
          'flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors',
          isToday
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground hover:bg-muted'
        )}
      >
        {day.day}
      </span>
    </div>
  )
}
