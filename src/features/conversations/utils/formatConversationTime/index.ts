import { DateTime } from 'luxon'

import { CONVERSATIONS_COPY } from '../../constants'

const LOCALE = 'es'
const RELATIVE_WINDOW_MINUTES = 60
const WEEKDAY_WINDOW_DAYS = 7

/**
 * Compact "when" for a list row, always in the business zone: minutes while it is fresh,
 * the hour during the day, then the weekday, then the date.
 */
export const formatConversationTime = (
  isoDate: string,
  timeZone: string,
  now: DateTime = DateTime.now()
): string => {
  const date = DateTime.fromISO(isoDate, { zone: timeZone }).setLocale(LOCALE)
  const current = now.setZone(timeZone).setLocale(LOCALE)

  const minutes = Math.floor(current.diff(date, 'minutes').minutes)
  if (minutes < 1) return CONVERSATIONS_COPY.justNow
  if (minutes < RELATIVE_WINDOW_MINUTES) return `${minutes} min`

  const days = Math.round(
    current.startOf('day').diff(date.startOf('day'), 'days').days
  )
  if (days <= 0) return date.toFormat('HH:mm')
  if (days === 1) return CONVERSATIONS_COPY.yesterday
  if (days < WEEKDAY_WINDOW_DAYS) return date.toFormat('ccc')
  return date.toFormat(date.year === current.year ? 'd MMM' : 'd MMM yyyy')
}
