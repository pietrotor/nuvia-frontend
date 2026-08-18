import { DateTime } from 'luxon'

import { OCCUPIED_STATUSES } from '../../constants'
import type { IAppointment } from '../../types'

/**
 * How full one day already is. Both sides of the comparison are moved to the timezone of
 * the business before being reduced to a calendar date, so a receptionist abroad still
 * counts the hours of the salon and an appointment late at night does not leak into the
 * next day.
 */
export const countOccupiedOnDay = (
  appointments: IAppointment[],
  timeZone: string,
  day: DateTime
): number => {
  const businessDay = day.setZone(timeZone).toISODate()

  return appointments.filter(appointment => {
    if (!OCCUPIED_STATUSES.includes(appointment.status)) return false

    return (
      DateTime.fromISO(appointment.startsAt, { zone: timeZone }).toISODate() ===
      businessDay
    )
  }).length
}
