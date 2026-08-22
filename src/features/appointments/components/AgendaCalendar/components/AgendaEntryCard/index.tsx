import { cn } from '@/utils/cn'

import {
  AGENDA_COPY,
  APPOINTMENT_STATUS_META,
  appointmentStatusLabel
} from '../../../../constants'
import { APPOINTMENT_STATUS_ICONS } from '../../../../constants/statusIcons'
import { AGENDA_ENTRY_COPY } from '../../constants'
import { AgendaEntryKindEnum } from '../../types'
import { toEntryTiming } from '../../utils/toEntryTiming'
import type { IAgendaEntryCardProps } from './types'

// Under this many minutes the card only fits one line, so it has to choose what to print.
const COMPACT_THRESHOLD_MINUTES = 45

export const AgendaEntryCard = ({
  event,
  showProfessional = false,
  isDense = false
}: IAgendaEntryCardProps) => {
  const minutes = (event.end.getTime() - event.start.getTime()) / 60_000
  const isCompact = minutes < COMPACT_THRESHOLD_MINUTES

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
  const statusLabel = appointmentStatusLabel(appointment)
  const { icon: StatusIcon, tone: statusTone } =
    APPOINTMENT_STATUS_ICONS[appointment.status]
  const { startLabel, endLabel, durationMinutes } = toEntryTiming(event)
  const rangeLabel = AGENDA_ENTRY_COPY.range(startLabel, endLabel)

  /* A roomy card prints the range: until what time the hour is taken is what the grid
   * draws and never writes, and reading it should not need the pointer. */
  const timeLabel = isCompact || isDense ? startLabel : rangeLabel

  /* The status travels in the second line rather than in a pill, so it survives a 30-min
   * card and a phone. When room runs out the service name is what goes: which hour is
   * taken, by whom, and whether it is paid for is what the grid is scanned for, and the
   * service is one click away in the detail. */
  const secondary = [
    timeLabel,
    statusLabel,
    isCompact ? null : appointment.service.name,
    showProfessional ? appointment.professional.name : null
  ]
    .filter(Boolean)
    .join(' · ')

  const ariaLabel = [
    appointment.client.name ?? AGENDA_COPY.unnamedClient,
    rangeLabel,
    AGENDA_ENTRY_COPY.duration(durationMinutes),
    statusLabel,
    appointment.service.name,
    showProfessional ? appointment.professional.name : null
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div className="flex h-full gap-1.5 overflow-hidden" aria-label={ariaLabel}>
      <span
        aria-hidden
        className={cn('w-1.5 shrink-0 rounded-full', status.accent)}
      />
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col justify-center gap-0.5',
          !isCompact && 'py-0.5'
        )}
      >
        <div className="flex min-w-0 items-center gap-1">
          {/* Shape as well as colour: a narrow column clips the words long before it
            * clips this, and it is the only channel left for whoever cannot tell the
            * orange bar from the red one. */}
          <StatusIcon aria-hidden className={cn('size-3 shrink-0', statusTone)} />
          <p
            className={cn(
              'truncate text-xs font-semibold leading-tight',
              status.isDimmed && 'line-through decoration-1'
            )}
          >
            {appointment.client.name ?? AGENDA_COPY.unnamedClient}
          </p>
        </div>
        <p className="truncate text-xs leading-tight text-foreground/70">
          {secondary}
        </p>
      </div>
    </div>
  )
}
