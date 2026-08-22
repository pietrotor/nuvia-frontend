import {
  Calendar,
  CalendarDays,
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

import { capitalize } from '@/utils/capitalize'
import { cn } from '@/utils/cn'

import { AGENDA_COPY } from '../../constants'
import { TOOLTIP_DELAY_MS } from '../AgendaCalendar/constants'
import type { IAgendaDatePickerProps } from './types'

const MONTHS_IN_YEAR = 12

/* Seven day cells of 2.25rem, and the height of a six week month. Both panels are pinned
 * to it so the popover does not resize under the pointer when the months take the place
 * of the days. */
const PANEL_SIZE = 'w-[15.75rem] min-h-[15.5rem]'

/* The arrows of the month are steps, not buttons to be framed: outlined boxes at both
 * ends of a mini calendar are two more lines than the header can carry. */
const STEP_BUTTON =
  'inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:size-8'

const CAPTION_ROW = 'relative flex items-center justify-center'

interface IPeriodToggleProps {
  label: string
  ariaLabel: string
  isPickingMonth: boolean
  onToggle: () => void
  /** The library names its grid after this id, so the label has to carry it. */
  id?: string
}

/**
 * What the panel is showing, and the way out of it. One tap swaps the days for the twelve
 * months of the year, which is what puts any date two taps away instead of a run of
 * clicks on an arrow.
 */
const PeriodToggle = ({
  label,
  ariaLabel,
  isPickingMonth,
  onToggle,
  id
}: IPeriodToggleProps) => (
  <button
    type="button"
    aria-expanded={isPickingMonth}
    aria-label={ariaLabel}
    onClick={onToggle}
    className="flex min-w-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
  >
    <span id={id} aria-live="polite" className="truncate">
      {label}
    </span>
    <ChevronDown
      aria-hidden
      className={cn(
        'size-4 shrink-0 text-muted-foreground transition-transform',
        isPickingMonth && 'rotate-180'
      )}
    />
  </button>
)

/**
 * The date on screen is also the control that changes it. Wraps the design system
 * calendar so months and years are reachable, because a mini calendar that only steps one
 * month at a time is not a way to get to November.
 */
export const AgendaDatePicker = ({
  date,
  today,
  label,
  compactLabel,
  onSelect
}: IAgendaDatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isPickingMonth, setIsPickingMonth] = useState(false)
  const [month, setMonth] = useState(() =>
    DateTime.fromJSDate(date).setLocale('es').startOf('month')
  )

  const shown = DateTime.fromJSDate(date)
  const now = DateTime.fromJSDate(today)

  // Opening starts from the day on screen: the month left behind by the last jump is not
  // where anyone means to continue.
  const handleOpenChange = (next: boolean) => {
    if (next) {
      setMonth(DateTime.fromJSDate(date).setLocale('es').startOf('month'))
      setIsPickingMonth(false)
    }

    setIsOpen(next)
  }

  const toggle = (id?: string) => (
    <PeriodToggle
      id={id}
      isPickingMonth={isPickingMonth}
      label={
        isPickingMonth
          ? month.toFormat('yyyy')
          : capitalize(month.toFormat('LLLL yyyy'))
      }
      ariaLabel={
        isPickingMonth
          ? AGENDA_COPY.datePicker.chooseDay
          : AGENDA_COPY.datePicker.chooseMonth
      }
      onToggle={() => setIsPickingMonth(current => !current)}
    />
  )

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      {/* The heading of the grid and the control that moves it are the same thing: two
        * lines both saying "11 de agosto" would be one too many. What tells somebody who is
        * not used to software that the date is *pressable* is the calendar next to it — a
        * bare string with a chevron reads as a title, and a title is not a button.
        *
        * Pulled back by its own padding so the heading starts on the same vertical as the
        * bar and the grid under it, instead of floating 10px in from everything else. */}
      <h2 className="-ml-2.5 min-w-0 flex-1">
        <Tooltip
          content={AGENDA_COPY.datePicker.open}
          delayDuration={TOOLTIP_DELAY_MS}
        >
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={AGENDA_COPY.datePicker.open}
              aria-expanded={isOpen}
              className={cn(
                'group flex h-11 w-full min-w-0 items-center gap-2 rounded-lg px-2.5 text-left text-base font-semibold leading-tight tracking-tight text-foreground sm:h-9 sm:text-lg',
                'transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isOpen && 'bg-muted'
              )}
            >
              <CalendarDays
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
              />
              <span className="truncate">
                <span className="sm:hidden">{compactLabel}</span>
                <span className="hidden sm:inline">{label}</span>
              </span>
              <ChevronDown
                aria-hidden
                className={cn(
                  'size-4 shrink-0 text-muted-foreground transition-transform',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
          </PopoverTrigger>
        </Tooltip>
      </h2>

      <PopoverContent align="start" className="w-auto p-3">
        {isPickingMonth ? (
          <div className={cn('flex flex-col gap-3', PANEL_SIZE)}>
            <div className={CAPTION_ROW}>
              <button
                type="button"
                aria-label={AGENDA_COPY.datePicker.previousYear}
                className={cn(STEP_BUTTON, 'absolute left-0')}
                onClick={() => setMonth(current => current.minus({ years: 1 }))}
              >
                <ChevronLeft className="size-4" />
              </button>

              {toggle()}

              <button
                type="button"
                aria-label={AGENDA_COPY.datePicker.nextYear}
                className={cn(STEP_BUTTON, 'absolute right-0')}
                onClick={() => setMonth(current => current.plus({ years: 1 }))}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 content-start gap-1">
              {Array.from({ length: MONTHS_IN_YEAR }, (_, index) =>
                month.set({ month: index + 1 })
              ).map(option => (
                <button
                  key={option.month}
                  type="button"
                  aria-current={option.hasSame(now, 'month') ? 'date' : undefined}
                  onClick={() => {
                    setMonth(option)
                    setIsPickingMonth(false)
                  }}
                  className={cn(
                    'truncate rounded-md px-1 py-2.5 text-sm capitalize transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    option.hasSame(now, 'month') && 'font-medium text-primary',
                    option.hasSame(shown, 'month') &&
                      'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'
                  )}
                >
                  {option.toFormat('LLLL')}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <Calendar
            mode="single"
            selected={date}
            today={today}
            month={month.toJSDate()}
            onMonthChange={next =>
              setMonth(DateTime.fromJSDate(next).setLocale('es'))
            }
            className={cn('flex flex-col gap-3 p-0', PANEL_SIZE)}
            classNames={{
              months: 'flex flex-col',
              month: 'flex flex-col gap-3',
              caption: CAPTION_ROW,
              nav_button: STEP_BUTTON,
              nav_button_previous: 'absolute left-0',
              nav_button_next: 'absolute right-0',
              head_cell: 'w-9 text-xs font-normal text-muted-foreground',
              row: 'mt-1 flex w-full',
              /* Today is a mark on the day, not a filled cell: the filled one is the day
               * being shown, and a calendar with two of them says neither. */
              day_today: 'font-semibold text-primary',
              day_selected:
                'bg-primary text-primary-foreground aria-selected:text-primary-foreground hover:bg-primary hover:text-primary-foreground'
            }}
            /* Only the label is ours. Leaving the arrows to the library keeps them from
             * being rebuilt on every render, which is what would drop the focus of
             * whoever is holding the keyboard on them. */
            components={{ CaptionLabel: props => toggle(props.id) }}
            onSelect={next => {
              setIsOpen(false)
              // Tapping the day already on screen hands back nothing: close and stay put.
              if (next) onSelect(next)
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}
