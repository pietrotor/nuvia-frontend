import { DateTime } from 'luxon'

/** Hour of a single message, in the business zone. */
export const formatMessageTime = (isoDate: string, timeZone: string): string =>
  DateTime.fromISO(isoDate, { zone: timeZone }).toFormat('HH:mm')
