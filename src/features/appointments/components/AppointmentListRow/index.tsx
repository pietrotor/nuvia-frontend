import { ChevronRight } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { cn } from '@/utils/cn'

import {
  APPOINTMENT_HISTORY_COPY,
  APPOINTMENT_STATUS_META,
  appointmentStatusLabel
} from '../../constants'
import { appointmentCounterpart } from '../../utils/appointmentCounterpart'
import type {
  IAppointmentListRowProps,
  IAppointmentStatusPillProps
} from './types'

export const AppointmentStatusPill = ({
  appointment
}: IAppointmentStatusPillProps) => {
  const status = APPOINTMENT_STATUS_META[appointment.status]

  return (
    <span
      title={status.meaning}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        status.badge
      )}
    >
      <span
        aria-hidden
        className={cn('size-1.5 rounded-full', status.accent)}
      />
      {appointmentStatusLabel(appointment)}
    </span>
  )
}

/**
 * One appointment, read left to right as a sentence: when, what and with whom, how it
 * ended. The chevron is there because the whole row opens the appointment.
 */
export const AppointmentListRow = ({
  appointment,
  perspective,
  timeZone,
  onSelect
}: IAppointmentListRowProps) => {
  const when = DateTime.fromISO(appointment.startsAt, {
    zone: timeZone
  }).setLocale('es')
  const status = APPOINTMENT_STATUS_META[appointment.status]
  const dateTileBg =
    status.event.split(/\s+/).find(token => token.startsWith('bg-')) ??
    'bg-muted/70'

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(appointment)}
        aria-label={APPOINTMENT_HISTORY_COPY.openAppointment(
          appointment.service.name,
          when.toFormat("d 'de' LLLL, HH:mm")
        )}
        className="group flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
      >
        <span
          className={cn(
            'flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-lg py-1.5',
            dateTileBg,
            status.isDimmed && 'opacity-70'
          )}
        >
          <span className="text-[0.625rem] font-semibold uppercase leading-none text-muted-foreground">
            {when.toFormat('LLL')}
          </span>
          <span className="text-base font-semibold tabular-nums leading-none text-foreground">
            {when.toFormat('dd')}
          </span>
        </span>

        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block truncate text-sm font-medium',
              status.isDimmed ? 'text-muted-foreground' : 'text-foreground'
            )}
          >
            {appointment.service.name}
          </span>
          <span className="block truncate text-xs text-muted-foreground">
            <span className="tabular-nums">{when.toFormat('HH:mm')}</span>
            <span aria-hidden className="px-1 text-muted-foreground/50">
              ·
            </span>
            {appointmentCounterpart(appointment, perspective)}
          </span>
        </span>

        <AppointmentStatusPill appointment={appointment} />

        <ChevronRight
          aria-hidden
          className="hidden size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-muted-foreground sm:block"
        />
      </button>
    </li>
  )
}
