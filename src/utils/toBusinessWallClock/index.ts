import { DateTime } from 'luxon'

/**
 * Turns an instant into a Date whose *local* wall clock equals the wall clock of the
 * business. A 15:00 appointment in La Paz then renders at 15:00 even if the browser
 * sits in Madrid, which lets the calendar grid stay unaware of timezones.
 *
 * The returned Date does not point at the original instant, so never send it back to
 * the API: it is for rendering only.
 *
 * @param instant ISO 8601 string in UTC, as the API sends it.
 * @param timeZone IANA zone of the business.
 */
export const toBusinessWallClock = (
  instant: string | Date,
  timeZone: string
): Date => {
  const zoned =
    instant instanceof Date
      ? DateTime.fromJSDate(instant).setZone(timeZone)
      : DateTime.fromISO(instant, { zone: timeZone })

  return new Date(
    zoned.year,
    zoned.month - 1,
    zoned.day,
    zoned.hour,
    zoned.minute,
    0,
    0
  )
}
