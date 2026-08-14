import { cn } from '@/utils/cn'

import { APPOINTMENT_STATUS_META } from '../../../../constants'
import { AGENDA_ENTRY_COPY } from '../../constants'
import { AgendaEntryKindEnum } from '../../types'
import { toEntryTiming } from '../../utils/toEntryTiming'
import type { IAgendaEntryCardProps } from '../AgendaEntryCard/types'

/**
 * A month cell holds a handful of lines, so an appointment gets exactly one: the hour and
 * who is coming. Two lines here would push the "+N más" link out of the cell.
 */
export const AgendaMonthEntryCard = ({
  event,
  showProfessional = false
}: IAgendaEntryCardProps) => {
  const { startLabel, endLabel, durationMinutes } = toEntryTiming(event)

  if (event.kind === AgendaEntryKindEnum.BLOCK) {
    return (
      <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {event.title}
      </span>
    )
  }

  const appointment = event.appointment
  if (!appointment) return null

  const status = APPOINTMENT_STATUS_META[appointment.status]
  const who = showProfessional
    ? `${appointment.client.name} · ${appointment.professional.name}`
    : appointment.client.name

  const ariaLabel = [
    appointment.client.name,
    AGENDA_ENTRY_COPY.range(startLabel, endLabel),
    AGENDA_ENTRY_COPY.duration(durationMinutes),
    status.label,
    appointment.service.name,
    showProfessional ? appointment.professional.name : null
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <span className="flex min-w-0 items-center gap-1.5" aria-label={ariaLabel}>
      <span
        aria-hidden
        className={cn('size-1.5 shrink-0 rounded-full', status.accent)}
      />
      <span className="shrink-0 text-xs tabular-nums text-foreground/70">
        {startLabel}
      </span>
      <span
        className={cn(
          'truncate text-xs font-medium',
          status.isDimmed && 'line-through decoration-1'
        )}
      >
        {who}
      </span>
    </span>
  )
}
