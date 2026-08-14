import { DateTime } from 'luxon'

/**
 * The inverse of `toBusinessWallClock`. Reads the wall clock the calendar grid handed
 * back — a Date built in the browser timezone that only means "15:00 on this day" — and
 * turns it into the instant that same wall clock represents at the business.
 *
 * This is the only way a date leaves the panel: sending the grid Date straight to the API
 * would book the appointment at the browser's hour, which for a receptionist travelling
 * or a badly configured machine silently moves every booking.
 *
 * @param wallClock Date whose local fields carry the intended hour of the business.
 * @param timeZone IANA zone of the business.
 * @returns ISO 8601 instant in UTC, the format the API takes.
 */
export const fromBusinessWallClock = (
  wallClock: Date,
  timeZone: string
): string => {
  const instant = DateTime.fromObject(
    {
      year: wallClock.getFullYear(),
      month: wallClock.getMonth() + 1,
      day: wallClock.getDate(),
      hour: wallClock.getHours(),
      minute: wallClock.getMinutes()
    },
    { zone: timeZone }
  )

  // An hour that does not exist locally (the jump forward of a DST change) is moved by
  // Luxon to the next valid one, which is the only sensible reading of it.
  return instant.toUTC().toISO() as string
}
