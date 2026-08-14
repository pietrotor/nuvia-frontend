import { DateTime } from 'luxon'

import { AppointmentStatusEnum, type IAppointment } from '../../types'

export interface IAppointmentRelation {
  /** When this person first appeared on the agenda. */
  firstAt: DateTime | null
  /** Last visit that actually happened — a cancelled slot is not a visit. */
  lastAttendedAt: DateTime | null
  /** What they book most often, once it happened more than once. */
  favoriteService: string | null
}

/**
 * The note in the margin of a paper ficha: since when, how long since the last visit, and
 * what they always ask for. All of it is already in the history the ficha loads, so it
 * costs no extra request.
 */
export const describeAppointmentRelation = (
  appointments: IAppointment[],
  timeZone: string
): IAppointmentRelation => {
  let firstAt: DateTime | null = null
  let lastAttendedAt: DateTime | null = null
  const byService = new Map<string, number>()

  for (const appointment of appointments) {
    const start = DateTime.fromISO(appointment.startsAt, {
      zone: timeZone
    }).setLocale('es')

    if (!firstAt || start < firstAt) firstAt = start

    if (appointment.status === AppointmentStatusEnum.ATTENDED) {
      if (!lastAttendedAt || start > lastAttendedAt) lastAttendedAt = start
      byService.set(
        appointment.service.name,
        (byService.get(appointment.service.name) ?? 0) + 1
      )
    }
  }

  let favoriteService: string | null = null
  let favoriteCount = 1

  for (const [name, count] of byService) {
    if (count > favoriteCount) {
      favoriteService = name
      favoriteCount = count
    }
  }

  return { firstAt, lastAttendedAt, favoriteService }
}
