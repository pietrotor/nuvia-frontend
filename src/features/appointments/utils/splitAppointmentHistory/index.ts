import { DateTime } from 'luxon'

import { capitalize } from '@/utils/capitalize'

import type { IAppointment } from '../../types'

export interface IAppointmentMonthGroup {
  key: string
  label: string
  appointments: IAppointment[]
}

export interface ISplitAppointmentHistory {
  /** Closest first: the ficha is read to answer "¿cuándo vuelve?". */
  upcoming: IAppointment[]
  /** Newest month first, and newest appointment first inside each month. */
  past: IAppointmentMonthGroup[]
}

/**
 * Cuts the history where a paper agenda cuts it: what is still coming is work, what
 * already happened is reference. A single reverse-chronological list buries the next
 * appointment among visits from a year ago.
 *
 * The cut is by time and not by status on purpose — a slot still marked "Confirmada"
 * after its hour passed belongs to the past, and seeing it there is what tells the
 * receptionist it was never closed.
 */
export const splitAppointmentHistory = (
  appointments: IAppointment[],
  timeZone: string,
  now: DateTime = DateTime.now()
): ISplitAppointmentHistory => {
  const upcoming: IAppointment[] = []
  const pastByMonth = new Map<string, IAppointmentMonthGroup>()
  const nowMillis = now.toMillis()

  const ordered = [...appointments].sort((left, right) =>
    right.startsAt.localeCompare(left.startsAt)
  )

  for (const appointment of ordered) {
    const start = DateTime.fromISO(appointment.startsAt, {
      zone: timeZone
    }).setLocale('es')

    if (start.toMillis() >= nowMillis) {
      upcoming.push(appointment)
      continue
    }

    const key = start.toFormat('yyyy-MM')
    const group = pastByMonth.get(key)

    if (group) {
      group.appointments.push(appointment)
    } else {
      pastByMonth.set(key, {
        key,
        label: capitalize(start.toFormat('LLLL yyyy')),
        appointments: [appointment]
      })
    }
  }

  return {
    upcoming: upcoming.reverse(),
    past: [...pastByMonth.values()]
  }
}
