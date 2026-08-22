import { DateTime } from 'luxon'

import { APPOINTMENT_STATUS_ORDER } from '../../../../constants'
import type { AppointmentStatusEnum, IAppointment } from '../../../../types'
import type { IAgendaDayLoad } from './types'

interface IToMonthLoadInput {
  appointments: IAppointment[]
  /** Days belong to the business, not to the device: a 23:30 appointment is that day. */
  timeZone: string
}

/**
 * How full each day of the month is, broken down by status.
 *
 * A month cell is one centimetre tall: three cropped cards and a "+5 más" answer neither
 * "what is on the 17th" (they are unreadable) nor "how busy is the 17th" (the number is
 * hidden behind a link). The question a month actually gets asked is the second one, so
 * the day is reduced to a total and the mix of colours behind it — and the day view is one
 * click away for the first.
 */
export const toMonthLoad = ({
  appointments,
  timeZone
}: IToMonthLoadInput): Map<string, IAgendaDayLoad> => {
  const byDay = new Map<string, Map<AppointmentStatusEnum, number>>()

  for (const appointment of appointments) {
    const day = DateTime.fromISO(appointment.startsAt, {
      zone: timeZone
    }).toISODate()

    if (!day) continue

    const counts =
      byDay.get(day) ?? new Map<AppointmentStatusEnum, number>()

    counts.set(appointment.status, (counts.get(appointment.status) ?? 0) + 1)
    byDay.set(day, counts)
  }

  return new Map(
    [...byDay].map(([day, counts]) => [
      day,
      {
        total: [...counts.values()].reduce((sum, count) => sum + count, 0),
        // Always in the order of the legend, so the same mix reads the same on every day.
        segments: APPOINTMENT_STATUS_ORDER.filter(status =>
          counts.has(status)
        ).map(status => ({ status, count: counts.get(status) ?? 0 }))
      }
    ])
  )
}
