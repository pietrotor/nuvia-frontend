import {
  Button,
  Check,
  ChevronDown,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip
} from 'design-system-eduno'

import { cn } from '@/utils/cn'

import {
  AGENDA_COPY,
  APPOINTMENT_STATUS_META,
  APPOINTMENT_STATUS_ORDER
} from '../../constants'
import { TOOLTIP_DELAY_MS } from '../AgendaCalendar/constants'
import { APPOINTMENT_STATUS_ICONS } from '../../constants/statusIcons'
import type { AppointmentStatusEnum } from '../../types'
import type { IAgendaStatusFilterProps } from './types'

const toggle = (
  statuses: AppointmentStatusEnum[],
  status: AppointmentStatusEnum
): AppointmentStatusEnum[] =>
  statuses.includes(status)
    ? statuses.filter(item => item !== status)
    : [...statuses, status]

/**
 * The legend of the grid and the status filter are the same control: a list that says what
 * each colour means is also the list you pick from to see only those appointments.
 *
 * Two reasons they are not separate. A legend that only informs spends a slot of the busiest
 * bar in the product without doing any work; and "show me the ones still owing a seña" is a
 * real morning task, so the colours may as well be the way to ask for it. The trigger keeps
 * the six dots visible, so the vocabulary of the grid is still on screen at a glance.
 *
 * Unlike the professionals and services filter this one applies on the tap instead of
 * behind an "Aplicar": it is a single dimension of six options, and seeing the grid answer
 * immediately is what teaches which colour is which.
 */
export const AgendaStatusFilter = ({
  statuses,
  onStatusesChange
}: IAgendaStatusFilterProps) => {
  const isShowingAll = statuses.length === 0

  return (
    <Popover>
      {/* "Estados" says the category, not what pressing it gives you. The tooltip is where
        * the double job — legend and filter — gets spelled out, because a first-time user
        * has no reason to guess that the dots are the vocabulary of the grid. */}
      <Tooltip
        content={AGENDA_COPY.statusFilter.triggerHint}
        delayDuration={TOOLTIP_DELAY_MS}
      >
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="h-11 shrink-0 gap-2 sm:h-10"
            aria-label={AGENDA_COPY.statusFilter.triggerAriaLabel(
              statuses.length
            )}
          >
            {/* The colours of the grid, compressed. Filtering dims the ones left out, so
              * the bar says what is being hidden without needing a number. */}
            <span aria-hidden className="flex items-center -space-x-1">
              {APPOINTMENT_STATUS_ORDER.map(status => (
                <span
                  key={status}
                  className={cn(
                    'size-2.5 rounded-full ring-2 ring-card transition-opacity',
                    APPOINTMENT_STATUS_META[status].accent,
                    !isShowingAll && !statuses.includes(status) && 'opacity-25'
                  )}
                />
              ))}
            </span>
            <span className="hidden sm:inline">
              {AGENDA_COPY.statusFilter.trigger}
            </span>
            <ChevronDown aria-hidden className="size-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
      </Tooltip>

      <PopoverContent align="end" className="w-[min(22rem,calc(100vw-2rem))] p-0">
        <div className="flex flex-col gap-0.5 px-4 pb-3 pt-4">
          <p className="text-sm font-semibold text-foreground">
            {AGENDA_COPY.statusFilter.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {AGENDA_COPY.statusFilter.description}
          </p>
        </div>

        <ul className="divide-y divide-border border-t border-border">
          <li>
            <button
              type="button"
              aria-pressed={isShowingAll}
              onClick={() => onStatusesChange([])}
              className={cn(
                'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
                isShowingAll ? 'bg-primary/5' : 'hover:bg-muted/60'
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">
                  {AGENDA_COPY.statusFilter.all}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {AGENDA_COPY.statusFilter.allHint}
                </span>
              </span>
              {isShowingAll && (
                <Check aria-hidden className="size-4 shrink-0 text-primary" />
              )}
            </button>
          </li>

          {APPOINTMENT_STATUS_ORDER.map(status => {
            const meta = APPOINTMENT_STATUS_META[status]
            const { icon: StatusIcon, tone } = APPOINTMENT_STATUS_ICONS[status]
            const isSelected = statuses.includes(status)

            return (
              <li key={status}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onStatusesChange(toggle(statuses, status))}
                  className={cn(
                    'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
                    isSelected ? 'bg-primary/5' : 'hover:bg-muted/60'
                  )}
                >
                  {/* The same dot and the same shape the card carries, so the panel is
                    * read as the key to the grid and not as a list of words. */}
                  <span
                    aria-hidden
                    className={cn(
                      'grid size-7 shrink-0 place-items-center rounded-full',
                      meta.badge
                    )}
                  >
                    <StatusIcon className={cn('size-3.5', tone)} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-foreground">
                      {meta.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {meta.meaning}
                    </span>
                  </span>

                  {isSelected && (
                    <Check aria-hidden className="size-4 shrink-0 text-primary" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
