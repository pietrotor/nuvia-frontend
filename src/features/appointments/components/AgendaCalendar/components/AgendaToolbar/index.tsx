import {
  Button,
  ChevronLeft,
  ChevronRight,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import type { ToolbarProps } from 'react-big-calendar'

import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../../../constants'
import { AGENDA_SHORTCUT_KEYS } from '../../../../hooks/useAgendaShortcuts'
import { AgendaViewEnum } from '../../../../types'
import { toAgendaPeriodTitle } from '../../../../utils/toAgendaPeriodTitle'
import { AGENDA_VIEW_LABELS, TOOLTIP_DELAY_MS } from '../../constants'
import type { IAgendaEntry } from '../../types'
import { AgendaDatePicker } from '../AgendaDatePicker'
import { AgendaDayStrip } from '../AgendaDayStrip'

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

/* Touch first: 44px is the floor for a target somebody in their sixties has to hit while a
 * client waits at the counter. A pointer is more precise, so the step down on a desktop
 * buys back a row of grid. */
const STEP_BUTTON = 'size-11 shrink-0 rounded-full sm:size-10'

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
  const today = getNow()
  const onCurrentPeriod = isCurrentPeriod(date, currentView, today)
  const fullTitle = toAgendaPeriodTitle({ date, view: currentView })
  const shortTitle = toAgendaPeriodTitle({
    date,
    view: currentView,
    isCompact: true
  })

  return (
    <div className="agenda-toolbar sticky top-0 z-20 flex flex-col gap-2 border-b border-border bg-card/95 px-2 py-2 backdrop-blur-sm sm:px-4 sm:py-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-6">
      <div className="flex min-w-0 flex-col gap-2">
        {/* The two arrows flank the date instead of stacking before it: which one moves
          * what is then a matter of position, and nobody has to read a label to find out. */}
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.previousPeriod[currentView],
              AGENDA_SHORTCUT_KEYS.previous
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label={AGENDA_COPY.previousPeriod[currentView]}
              onClick={() => onNavigate('PREV')}
              className={STEP_BUTTON}
            >
              <ChevronLeft className="size-5" />
            </Button>
          </Tooltip>

          <AgendaDatePicker
            date={date}
            today={today}
            label={fullTitle}
            compactLabel={shortTitle}
            onSelect={next => onNavigate('DATE', next)}
          />

          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.nextPeriod[currentView],
              AGENDA_SHORTCUT_KEYS.next
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label={AGENDA_COPY.nextPeriod[currentView]}
              onClick={() => onNavigate('NEXT')}
              className={STEP_BUTTON}
            >
              <ChevronRight className="size-5" />
            </Button>
          </Tooltip>

          {/* Never switched off. A control that greys out when it has nothing left to do
            * reads as broken; saying "you are already here" carries the same information
            * without the target vanishing from under the finger. */}
          <Tooltip
            content={
              onCurrentPeriod
                ? AGENDA_COPY.onToday
                : AGENDA_COPY.withShortcut(
                    AGENDA_COPY.backToToday,
                    AGENDA_SHORTCUT_KEYS.today
                  )
            }
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              variant="ghost"
              aria-current={onCurrentPeriod ? 'date' : undefined}
              onClick={() => onNavigate('TODAY')}
              className={cn(
                'h-11 shrink-0 px-3 sm:h-10',
                onCurrentPeriod &&
                  'bg-muted/70 font-semibold text-foreground hover:bg-muted'
              )}
            >
              {AGENDA_COPY.today}
            </Button>
          </Tooltip>
        </div>

        {/* The week as seven taps, on the screen where the day view is the one that gets
          * used and a popover costs three precise taps to move one day. */}
        {currentView === AgendaViewEnum.DAY && (
          <AgendaDayStrip
            date={date}
            today={today}
            onSelect={next => onNavigate('DATE', next)}
            className="sm:hidden"
          />
        )}
      </div>

      {/* A tonal track with the current view raised out of it: one shape, no outlines. The
        * inactive labels sit at `foreground/70` rather than `muted-foreground`, which on
        * top of `bg-muted` was too little contrast to read comfortably. */}
      <ToggleGroup
        type="single"
        value={currentView}
        onValueChange={value => value && onView(value as AgendaViewEnum)}
        aria-label={AGENDA_COPY.viewLabel}
        className="grid shrink-0 grid-cols-3 gap-0.5 rounded-xl bg-muted p-1 lg:w-auto"
      >
        {Object.values(AgendaViewEnum).map(option => {
          /* The selected view is styled from the value, not from `data-[state=on]`: the
           * tooltip trigger renders `asChild` and hands the item its own `data-state`
           * ("closed" / "delayed-open"), which lands after the one the toggle sets, so
           * the attribute never reads "on" and the raised tab would never show. */
          const isSelected = option === currentView

          return (
            <Tooltip
              key={option}
              content={AGENDA_COPY.withShortcut(
                AGENDA_COPY.viewBy(AGENDA_VIEW_LABELS[option]),
                AGENDA_SHORTCUT_KEYS[option]
              )}
              delayDuration={TOOLTIP_DELAY_MS}
            >
              <ToggleGroupItem
                value={option}
                aria-label={AGENDA_COPY.viewBy(AGENDA_VIEW_LABELS[option])}
                className={cn(
                  'h-10 rounded-lg px-4 text-sm font-medium transition-colors lg:h-9',
                  isSelected
                    ? 'bg-card font-semibold text-foreground shadow-surface hover:bg-card hover:text-foreground'
                    : 'text-foreground/70 hover:bg-transparent hover:text-foreground'
                )}
              >
                {AGENDA_VIEW_LABELS[option]}
              </ToggleGroupItem>
            </Tooltip>
          )
        })}
      </ToggleGroup>
    </div>
  )
}
