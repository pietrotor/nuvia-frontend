import { EmptyState } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { APPOINTMENT_STATUS_META } from '@/features/appointments/constants'
import type { IAppointment } from '@/features/appointments/types'

import { CLIENTS_COPY } from '../../../../constants'

interface IClientActivitySectionProps {
  appointments: IAppointment[]
  timeZone: string
}

export const ClientActivitySection = ({
  appointments,
  timeZone
}: IClientActivitySectionProps) => {
  if (appointments.length === 0) {
    return (
      <div className="flex min-h-[14rem] items-center justify-center py-8">
        <EmptyState
          title={CLIENTS_COPY.detail.noActivityTitle}
          description={CLIENTS_COPY.detail.noActivityDescription}
        />
      </div>
    )
  }

  const activity = [...appointments].sort(
    (left, right) =>
      DateTime.fromISO(right.startsAt).toMillis() -
      DateTime.fromISO(left.startsAt).toMillis()
  )

  return (
    <ol className="flex max-w-3xl flex-col divide-y divide-border">
      {activity.map(appointment => {
        const when = DateTime.fromISO(appointment.startsAt, {
          zone: timeZone
        }).setLocale('es')
        const status = APPOINTMENT_STATUS_META[appointment.status]

        return (
          <li
            key={appointment.id}
            className="grid gap-2 py-4 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
          >
            <time
              dateTime={appointment.startsAt}
              className="text-xs tabular-nums text-muted-foreground"
            >
              {when.toFormat("dd LLL yyyy, HH:mm")}
            </time>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                {CLIENTS_COPY.detail.appointmentActivity(
                  status.label.toLocaleLowerCase('es')
                )}
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {appointment.service.name} · {appointment.professional.name}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
