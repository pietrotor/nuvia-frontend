import { EmptyState, Skeleton } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { DetailSection } from '@/components/DetailSection'
import { cn } from '@/utils/cn'

import { APPOINTMENT_HISTORY_COPY, APPOINTMENT_STATUS_META } from '../../constants'
import type { IAppointment } from '../../types'
import { splitAppointmentHistory } from '../../utils/splitAppointmentHistory'
import type {
  IAppointmentActivitySectionProps,
  TAppointmentPerspective
} from './types'

interface IAppointmentRowProps {
  appointment: IAppointment
  timeZone: string
  perspective: TAppointmentPerspective
  /** The next one coming gets the only tinted row on the page. */
  isNext?: boolean
  onSelect?: (appointment: IAppointment) => void
}

const AppointmentRow = ({
  appointment,
  timeZone,
  perspective,
  isNext = false,
  onSelect
}: IAppointmentRowProps) => {
  const when = DateTime.fromISO(appointment.startsAt, {
    zone: timeZone
  }).setLocale('es')
  const status = APPOINTMENT_STATUS_META[appointment.status]
  const counterpart =
    perspective === 'client'
      ? appointment.professional.name
      : appointment.client.name

  const content = (
    <>
      <span
        className={cn(
          'flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-md py-1',
          isNext ? 'bg-primary/10' : 'bg-muted/60'
        )}
      >
        <span className="text-[0.625rem] font-medium uppercase leading-none tracking-wide text-muted-foreground">
          {when.toFormat('LLL')}
        </span>
        <span className="text-base font-semibold leading-none tabular-nums text-foreground">
          {when.toFormat('dd')}
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">
          {appointment.service.name}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          <span className="tabular-nums">{when.toFormat('HH:mm')}</span>
          <span className="px-1 text-muted-foreground/50">·</span>
          {counterpart}
        </span>
      </span>

      <span
        className={cn(
          'shrink-0 rounded-md px-2 py-0.5 text-xs font-medium',
          status.badge
        )}
      >
        {status.label}
      </span>
    </>
  )

  const shell = cn(
    'flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left',
    isNext && 'bg-primary/5',
    status.isDimmed && !isNext && 'opacity-70'
  )

  if (!onSelect) {
    return (
      <li className={shell}>{content}</li>
    )
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(appointment)}
        aria-label={APPOINTMENT_HISTORY_COPY.openAppointment(
          appointment.service.name,
          when.toFormat("d 'de' LLLL, HH:mm")
        )}
        className={cn(
          shell,
          'transition-colors hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isNext ? 'hover:bg-primary/10' : 'hover:bg-muted/60'
        )}
      >
        {content}
      </button>
    </li>
  )
}

/**
 * Everything that ever happened with this person, split where it matters. The upcoming
 * block answers the question the ficha is opened for, and the past is grouped by month so
 * a long history stays scannable instead of turning into one endless list.
 */
export const AppointmentActivitySection = ({
  appointments,
  timeZone,
  perspective,
  isLoading = false,
  emptyTitle,
  emptyDescription,
  onSelect
}: IAppointmentActivitySectionProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-16 w-full rounded-lg" />
        <Skeleton className="h-16 w-full rounded-lg" />
        <Skeleton className="h-16 w-full rounded-lg" />
      </div>
    )
  }

  if (appointments.length === 0) {
    return (
      <div className="flex min-h-[14rem] items-center justify-center py-8">
        <EmptyState title={emptyTitle} description={emptyDescription} />
      </div>
    )
  }

  const { upcoming, past } = splitAppointmentHistory(appointments, timeZone)

  return (
    <div className="flex flex-col gap-8">
      {upcoming.length > 0 ? (
        <DetailSection
          title={APPOINTMENT_HISTORY_COPY.upcoming}
          count={upcoming.length}
        >
          <ul className="-mx-2 flex flex-col gap-0.5">
            {upcoming.map((appointment, index) => (
              <AppointmentRow
                key={appointment.id}
                appointment={appointment}
                timeZone={timeZone}
                perspective={perspective}
                isNext={index === 0}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </DetailSection>
      ) : null}

      {past.length > 0 ? (
        <DetailSection title={APPOINTMENT_HISTORY_COPY.past}>
          <div className="flex flex-col gap-5">
            {past.map(group => (
              <div key={group.key} className="flex flex-col gap-1">
                <p className="text-xs font-medium text-muted-foreground/70">
                  {group.label}
                </p>
                <ul className="-mx-2 flex flex-col gap-0.5">
                  {group.appointments.map(appointment => (
                    <AppointmentRow
                      key={appointment.id}
                      appointment={appointment}
                      timeZone={timeZone}
                      perspective={perspective}
                      onSelect={onSelect}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}
    </div>
  )
}
