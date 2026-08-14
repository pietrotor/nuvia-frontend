import { cn } from '@/utils/cn'

import { APPOINTMENT_STATUS_META } from '../../../../constants'
import { AGENDA_ENTRY_COPY } from '../../constants'
import { AgendaEntryKindEnum } from '../../types'
import { toEntryTiming } from '../../utils/toEntryTiming'
import type { IAgendaEntryCardProps } from './types'

// Under this many minutes the card only fits one line, so the service name is dropped
// before it turns into unreadable clipped text.
const COMPACT_THRESHOLD_MINUTES = 45
const STATUS_THRESHOLD_MINUTES = 60

export const AgendaEntryCard = ({
  event,
  showProfessional = false,
  isDense = false
}: IAgendaEntryCardProps) => {
  const minutes = (event.end.getTime() - event.start.getTime()) / 60_000
  const isCompact = minutes < COMPACT_THRESHOLD_MINUTES
  /* In a narrow column the pill would eat the name and leave three letters of it: the
   * colour of the bar already carries the status, and the legend says what it means. */
  const showStatus = minutes >= STATUS_THRESHOLD_MINUTES && !isDense

  // What is being decided on right now: it says which stretch, and nothing else.
  if (event.kind === AgendaEntryKindEnum.SELECTION) {
    return (
      <div className="flex h-full items-start justify-center overflow-hidden px-1 pt-1">
        <span className="truncate text-xs font-semibold text-primary">
          {event.title}
        </span>
      </div>
    )
  }

  if (event.kind === AgendaEntryKindEnum.BLOCK) {
    return (
      <div className="flex h-full flex-col justify-center overflow-hidden px-2">
        <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {event.title}
        </span>
      </div>
    )
  }

  const appointment = event.appointment
  if (!appointment) return null

  const status = APPOINTMENT_STATUS_META[appointment.status]
  const { startLabel, endLabel, durationMinutes } = toEntryTiming(event)
  const rangeLabel = AGENDA_ENTRY_COPY.range(startLabel, endLabel)

  /* A roomy card prints the range: until what time the hour is taken is what the grid
   * draws and never writes, and reading it should not need the pointer. */
  const timeLabel = isCompact || isDense ? startLabel : rangeLabel
  const secondary = isCompact
    ? showProfessional
      ? `${timeLabel} · ${appointment.professional.name}`
      : `${timeLabel} · ${appointment.service.name}`
    : [
        timeLabel,
        appointment.service.name,
        showProfessional ? appointment.professional.name : null
      ]
        .filter(Boolean)
        .join(' · ')

  const ariaLabel = [
    appointment.client.name,
    rangeLabel,
    AGENDA_ENTRY_COPY.duration(durationMinutes),
    status.label,
    appointment.service.name,
    showProfessional ? appointment.professional.name : null
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div
      className="flex h-full gap-1.5 overflow-hidden"
      aria-label={ariaLabel}
    >
      <span
        aria-hidden
        className={cn('w-1.5 shrink-0 rounded-full', status.accent)}
      />
      <div
        className={cn(
          'flex min-w-0 flex-1',
          isCompact
            ? 'flex-row items-center gap-1.5'
            : 'flex-col justify-center gap-0.5 py-0.5'
        )}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <p
            className={cn(
              'truncate text-xs font-semibold leading-tight',
              status.isDimmed && 'line-through decoration-1'
            )}
          >
            {appointment.client.name}
          </p>
          {showStatus && (
            <span
              className={cn(
                'hidden max-w-24 shrink-0 truncate rounded px-1.5 py-0.5 text-xs font-medium leading-none sm:inline',
                status.badge
              )}
            >
              {status.label}
            </span>
          )}
        </div>
        <p className="truncate text-xs leading-tight text-foreground/70">
          {secondary}
        </p>
      </div>
    </div>
  )
}
