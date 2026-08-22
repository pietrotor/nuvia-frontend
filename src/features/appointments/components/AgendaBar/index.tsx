import {
  Button,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useState } from 'react'

import { cn } from '@/utils/cn'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { AGENDA_COPY } from '../../constants'
import { AGENDA_SHORTCUT_KEYS } from '../../hooks/useAgendaShortcuts'
import { AgendaViewEnum } from '../../types'
import { shiftAgendaPeriod } from '../../utils/shiftAgendaPeriod'
import { toAgendaPeriodTitle } from '../../utils/toAgendaPeriodTitle'
import { AGENDA_VIEW_LABELS, TOOLTIP_DELAY_MS } from '../AgendaCalendar/constants'
import { AgendaDatePicker } from '../AgendaDatePicker'
import { AgendaDayStrip } from '../AgendaDayStrip'
import type { IAgendaBarProps } from './types'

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
 * buys back a row of grid.
 *
 * The three cells are square because they live inside one frame: the group is the shape,
 * and a rounded target inside a rounded box is two edges saying the same thing. */
const STEP_BUTTON =
  'size-11 shrink-0 rounded-none text-muted-foreground hover:text-foreground sm:size-9'

const TODAY_BUTTON = 'h-11 shrink-0 rounded-none px-3 text-sm sm:h-9'

/**
 * Everything that decides what the grid shows, in one bar: the day, the way to move
 * through it, what is being hidden and the way to add to it.
 *
 * It used to be two — a page header with the filters and a second bar inside the calendar
 * with the date — which cost a whole row of grid and split one question ("what am I
 * looking at?") across two places. It also does not belong to the calendar library
 * anymore: `AgendaCalendar` renders no toolbar of its own, so the day and the view are
 * plain state here, the same state the keyboard shortcuts move.
 */
export const AgendaBar = ({
  date,
  view,
  timeZone,
  summary,
  onDateChange,
  onViewChange,
  context,
  filters,
  layout,
  action
}: IAgendaBarProps) => {
  const [isViewPickerOpen, setIsViewPickerOpen] = useState(false)
  const today = toBusinessWallClock(new Date(), timeZone)
  const onCurrentPeriod = isCurrentPeriod(date, view, today)
  const fullTitle = toAgendaPeriodTitle({ date, view })
  const shortTitle = toAgendaPeriodTitle({ date, view, isCompact: true })

  const step = (steps: number) =>
    onDateChange(shiftAgendaPeriod({ date, view, steps }))

  /* The bar has two stable desktop rows instead of waiting for an ultra-wide viewport:
   * when + primary action lead, while context + visibility + layout support them below.
   * On a phone those same groups stack in task order without changing the focus order. */
  return (
    <header className="grid grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      {/* The date leads and the controls follow it: what somebody opening the agenda needs
        * to read first is which day is on screen, not how to leave it. Never shrinks: if
        * something has to give, it is the row of controls, not the day. */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:col-start-1 lg:row-start-1">
        <AgendaDatePicker
          date={date}
          today={today}
          label={fullTitle}
          compactLabel={shortTitle}
          onSelect={onDateChange}
        />

        {/* One instrument for moving in time instead of three loose targets scattered
          * around the date. Framed and grey, so the day beside it stays the loudest thing
          * in the bar. */}
        <div className="flex shrink-0 items-center divide-x divide-border rounded-lg border border-border">
          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.previousPeriod[view],
              AGENDA_SHORTCUT_KEYS.previous
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label={AGENDA_COPY.previousPeriod[view]}
              onClick={() => step(-1)}
              className={cn(STEP_BUTTON, 'rounded-l-lg')}
            >
              <ChevronLeft className="size-4" />
            </Button>
          </Tooltip>

          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.nextPeriod[view],
              AGENDA_SHORTCUT_KEYS.next
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label={AGENDA_COPY.nextPeriod[view]}
              onClick={() => step(1)}
              className={STEP_BUTTON}
            >
              <ChevronRight className="size-4" />
            </Button>
          </Tooltip>

          {/* Never switched off. A control that greys out when it has nothing left to do
            * reads as broken; saying "you are already here" carries the same information
            * without the target vanishing from under the finger. Standing on today only
            * drains its colour — the cell stays, so it never reads as a label. */}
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
              onClick={() => onDateChange(today)}
              className={cn(
                TODAY_BUTTON,
                'rounded-r-lg',
                onCurrentPeriod
                  ? 'text-muted-foreground hover:text-foreground'
                  : 'font-medium text-foreground'
              )}
            >
              {AGENDA_COPY.today}
            </Button>
          </Tooltip>
        </div>

        {/* How full the period is, next to the period. The first thing to go when the row
          * gets tight: it is the only text here nobody is looking for. */}
        <p
          aria-hidden
          className="hidden shrink-0 text-sm tabular-nums text-muted-foreground lg:block"
        >
          {summary}
        </p>
      </div>

      {/* The week as seven taps, on the screen where the day view is the one that gets used
        * and a popover costs three precise taps to move one day. */}
      {view === AgendaViewEnum.DAY && (
        <AgendaDayStrip
          date={date}
          today={today}
          onSelect={onDateChange}
          className="sm:hidden"
        />
      )}

      {/* View stays secondary beside the one dominant action. On mobile the action keeps
        * the remaining width; on desktop this pair anchors the top-right corner. */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:col-start-2 lg:row-start-1 lg:justify-self-end">
        <Popover open={isViewPickerOpen} onOpenChange={setIsViewPickerOpen}>
          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.viewBy(AGENDA_VIEW_LABELS[view]),
              AGENDA_SHORTCUT_KEYS[view]
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                aria-label={AGENDA_COPY.viewLabel}
                aria-expanded={isViewPickerOpen}
                className="h-11 min-w-[7rem] shrink-0 justify-between gap-2 sm:h-10"
              >
                <span>{AGENDA_VIEW_LABELS[view]}</span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    'size-4 text-muted-foreground transition-transform',
                    isViewPickerOpen && 'rotate-180'
                  )}
                />
              </Button>
            </PopoverTrigger>
          </Tooltip>

          <PopoverContent align="end" className="w-48 p-1.5">
            <div role="radiogroup" aria-label={AGENDA_COPY.viewLabel}>
              {Object.values(AgendaViewEnum).map(option => {
                const isSelected = option === view

                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onViewChange(option)
                      setIsViewPickerOpen(false)
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      isSelected
                        ? 'bg-primary/5 font-medium text-foreground'
                        : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                    )}
                  >
                    <span>{AGENDA_VIEW_LABELS[option]}</span>
                    {isSelected ? (
                      <Check aria-hidden className="size-4 text-primary" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </PopoverContent>
        </Popover>

        <div className="min-w-0 flex-1 sm:flex-none">{action}</div>
      </div>

      {/* Context is not a filter: it names the room being operated. Visibility controls
        * follow it as a tight group, while the rare layout preference stays at the edge. */}
      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:col-span-2 lg:row-start-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          {context}
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {filters}
          </div>
        </div>

        {layout ? <div className="shrink-0">{layout}</div> : null}
      </div>
    </header>
  )
}
