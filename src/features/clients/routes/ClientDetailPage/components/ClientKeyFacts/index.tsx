import { AlertTriangle, Check, CircleX, Clock } from 'design-system-eduno'
import { DateTime } from 'luxon'

import { KeyFactsCard } from '@/components/KeyFactsCard'
import { APPOINTMENT_HISTORY_COPY } from '@/features/appointments/constants'
import {
  AppointmentStatusEnum,
  type IAppointment
} from '@/features/appointments/types'
import type { IAppointmentHistoryCounts } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { capitalize } from '@/utils/capitalize'

import { CLIENTS_COPY } from '../../../../constants'

interface IClientKeyFactsProps {
  appointments: IAppointment[]
  counts: IAppointmentHistoryCounts
  favoriteService: string | null
  timeZone: string
}

/**
 * The three questions asked before writing back: do they come, when were they last
 * here, and do they show up. Only a plantón earns colour on the figure.
 */
export const ClientKeyFacts = ({
  appointments,
  counts,
  favoriteService,
  timeZone
}: IClientKeyFactsProps) => {
  const lastVisit = appointments
    .filter(
      appointment => appointment.status === AppointmentStatusEnum.ATTENDED
    )
    .reduce<IAppointment | null>(
      (latest, appointment) =>
        !latest ||
        DateTime.fromISO(appointment.startsAt) >
          DateTime.fromISO(latest.startsAt)
          ? appointment
          : latest,
      null
    )
  const lastVisitAt = lastVisit
    ? DateTime.fromISO(lastVisit.startsAt, { zone: timeZone }).setLocale('es')
    : null

  return (
    <KeyFactsCard
      facts={[
        {
          id: 'visits',
          icon: Check,
          tone: counts.attended > 0 ? 'success' : 'neutral',
          label: CLIENTS_COPY.detail.facts.visits,
          value: counts.attended,
          detail: favoriteService
            ? `${APPOINTMENT_HISTORY_COPY.favoriteService} ${favoriteService}`
            : counts.attended === 0
              ? CLIENTS_COPY.detail.noVisitsHint
              : null
        },
        {
          id: 'last-visit',
          icon: Clock,
          tone: lastVisitAt ? 'primary' : 'neutral',
          label: CLIENTS_COPY.detail.facts.lastVisit,
          isEmpty: !lastVisitAt,
          value: lastVisitAt
            ? capitalize(lastVisitAt.toRelative({ base: DateTime.now() }) ?? '')
            : CLIENTS_COPY.detail.neverVisited,
          detail:
            lastVisit && lastVisitAt
              ? `${lastVisitAt.toFormat('d LLL yyyy')} · ${lastVisit.service.name}`
              : null
        },
        {
          id: 'no-shows',
          icon: counts.noShow > 0 ? AlertTriangle : CircleX,
          tone: counts.noShow > 0 ? 'alert' : 'neutral',
          label: CLIENTS_COPY.detail.facts.noShows,
          value: counts.noShow,
          detail:
            counts.cancelled > 0
              ? CLIENTS_COPY.detail.cancellations(counts.cancelled)
              : CLIENTS_COPY.detail.noCancellations
        }
      ]}
    />
  )
}
