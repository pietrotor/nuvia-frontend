import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'
import { formatMoney } from '@/utils/formatMoney'

import {
  AGENDA_COPY,
  APPOINTMENT_STATUS_META,
  appointmentStatusLabel
} from '../../../../../constants'
import {
  AGENDA_ENTRY_COPY,
  AGENDA_ENTRY_TOOLTIP_COPY
} from '../../../constants'
import { toEntryTiming } from '../../../utils/toEntryTiming'
import type { IAgendaEntryDetailsProps } from './types'

interface IFactProps {
  label: string
  children: ReactNode
}

/* Named values instead of a chain of middle dots: on a grid full of appointments the
 * label is what makes the line readable at a glance, without reading it twice. */
const Fact = ({ label, children }: IFactProps) => (
  <>
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="min-w-0 text-foreground">{children}</dd>
  </>
)

/**
 * The hours the card cannot spell out. A 30-minute appointment on the grid has room for
 * a name and little else, so when it ends — the thing the grid draws but never writes —
 * is read here, and it is what the layout gives its weight to. Nothing is clipped: a
 * preview that truncates every value says less than the card it explains.
 */
export const AgendaEntryDetails = ({ event }: IAgendaEntryDetailsProps) => {
  const { startLabel, endLabel, durationMinutes, dayLabel } =
    toEntryTiming(event)

  const when = (
    <div>
      <p className="text-sm font-semibold tabular-nums text-foreground">
        {AGENDA_ENTRY_COPY.range(startLabel, endLabel)}
        <span className="ml-2 text-xs font-normal text-muted-foreground">
          {AGENDA_ENTRY_COPY.duration(durationMinutes)}
        </span>
      </p>
      <p className="text-xs text-muted-foreground">{dayLabel}</p>
    </div>
  )

  const appointment = event.appointment

  if (!appointment) {
    return (
      <div className="flex flex-col gap-2.5">
        <div>
          <p className="text-sm font-semibold text-foreground">{event.title}</p>
          <p className="text-xs text-muted-foreground">
            {AGENDA_ENTRY_TOOLTIP_COPY.blockKind}
          </p>
        </div>

        {when}

        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-border pt-2 text-xs">
          <Fact label={AGENDA_ENTRY_TOOLTIP_COPY.scope}>
            {event.block?.professional?.name ??
              AGENDA_ENTRY_TOOLTIP_COPY.wholeBusiness}
          </Fact>
        </dl>
      </div>
    )
  }

  const status = APPOINTMENT_STATUS_META[appointment.status]

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 text-sm font-semibold text-foreground">
          {appointment.client.name ?? AGENDA_COPY.unnamedClient}
        </p>
        <span
          className={cn(
            'shrink-0 rounded px-1.5 py-0.5 text-xs font-medium',
            status.badge
          )}
        >
          {appointmentStatusLabel(appointment)}
        </span>
      </div>

      {when}

      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-border pt-2 text-xs">
        <Fact label={AGENDA_ENTRY_TOOLTIP_COPY.service}>
          {appointment.service.name}
        </Fact>
        <Fact label={AGENDA_ENTRY_TOOLTIP_COPY.price}>
          {formatMoney(appointment.service.price)}
          {appointment.service.requiresDeposit && (
            <span className="text-muted-foreground">
              {` · ${AGENDA_COPY.requiresDepositBadge}`}
            </span>
          )}
        </Fact>
        <Fact label={AGENDA_ENTRY_TOOLTIP_COPY.professional}>
          {appointment.professional.name}
        </Fact>
      </dl>
    </div>
  )
}
