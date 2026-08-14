import {
  Button,
  ChevronLeft,
  ChevronRight,
  ToggleGroup,
  ToggleGroupItem
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import type { ToolbarProps } from 'react-big-calendar'

import { capitalize } from '@/utils/capitalize'
import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../constants'
import { AgendaViewEnum } from '../../../../types'
import { AGENDA_VIEW_LABELS } from '../../constants'
import type { IAgendaEntry } from '../../types'
import { AgendaDatePicker } from '../AgendaDatePicker'

/** Reads like a person would say the date out loud, not like a machine timestamp. */
const toTitle = (
  date: Date,
  view: AgendaViewEnum,
  compact: boolean
): string => {
  const current = DateTime.fromJSDate(date).setLocale('es')

  if (view === AgendaViewEnum.MONTH) {
    return capitalize(
      compact
        ? current.toFormat('LLL yyyy')
        : current.toFormat("LLLL 'de' yyyy")
    )
  }

  if (view === AgendaViewEnum.WEEK) {
    const start = current.startOf('week')
    const end = current.endOf('week')
    const sameMonth = start.hasSame(end, 'month')

    if (compact) {
      return capitalize(
        sameMonth
          ? `${start.day}–${end.day} ${start.toFormat('LLL')}`
          : `${start.toFormat('d LLL')} – ${end.toFormat('d LLL')}`
      )
    }

    return capitalize(
      sameMonth
        ? `${start.day} – ${end.day} de ${start.toFormat("LLLL 'de' yyyy")}`
        : `${start.toFormat('d LLL')} – ${end.toFormat("d LLL 'de' yyyy")}`
    )
  }

  return capitalize(
    compact
      ? current.toFormat('ccc d LLL')
      : current.toFormat("cccc d 'de' LLLL")
  )
}

const isCurrentPeriod = (
  date: Date,
  view: AgendaViewEnum,
  now: Date
): boolean => {
  const current = DateTime.fromJSDate(date)
  const today = DateTime.fromJSDate(now)

  if (view === AgendaViewEnum.MONTH) return current.hasSame(today, 'month')
  if (view === AgendaViewEnum.WEEK) return current.hasSame(today, 'week')
  return current.hasSame(today, 'day')
}

interface IAgendaToolbarProps extends ToolbarProps<IAgendaEntry, object> {
  /** Today at the salon. The clock of the device is not the one the shift runs on. */
  getNow: () => Date
}

export const AgendaToolbar = ({
  date,
  view,
  onNavigate,
  onView,
  getNow
}: IAgendaToolbarProps) => {
  const currentView = view as AgendaViewEnum
  const onCurrentPeriod = isCurrentPeriod(date, currentView, getNow())
  const fullTitle = toTitle(date, currentView, false)
  const shortTitle = toTitle(date, currentView, true)

  return (
    /* One row on a desktop and two on a phone, by wrapping rather than by a breakpoint:
     * the arrows, the date and today stay together, and the view switcher drops below when
     * there is no room for it beside them. */
    <div className="agenda-toolbar sticky top-0 z-20 flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-border bg-card/95 px-2 py-2.5 backdrop-blur-sm sm:gap-x-2 sm:px-6 sm:py-3">
      <div className="flex shrink-0 items-center">
        <Button
          variant="ghost"
          size="icon"
          aria-label={AGENDA_COPY.previousPeriod}
          onClick={() => onNavigate('PREV')}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={AGENDA_COPY.nextPeriod}
          onClick={() => onNavigate('NEXT')}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>

      <AgendaDatePicker
        date={date}
        today={getNow()}
        label={fullTitle}
        compactLabel={shortTitle}
        onSelect={next => onNavigate('DATE', next)}
      />

      <Button
        variant="ghost"
        size="sm"
        disabled={onCurrentPeriod}
        onClick={() => onNavigate('TODAY')}
        className="shrink-0"
      >
        {AGENDA_COPY.today}
      </Button>

      {/* A tonal track with the current view raised out of it: one shape, no outlines. */}
      <ToggleGroup
        type="single"
        value={currentView}
        onValueChange={value => value && onView(value as AgendaViewEnum)}
        className="grid w-full grid-cols-3 gap-0.5 rounded-lg bg-muted p-0.5 sm:w-auto"
      >
        {Object.values(AgendaViewEnum).map(option => (
          <ToggleGroupItem
            key={option}
            value={option}
            aria-label={AGENDA_COPY.viewBy(AGENDA_VIEW_LABELS[option])}
            className={cn(
              'h-8 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-transparent hover:text-foreground',
              'data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-sm'
            )}
          >
            {AGENDA_VIEW_LABELS[option]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
