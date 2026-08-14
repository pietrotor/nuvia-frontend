import { DateTime } from 'luxon'

import type { TWeekday } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'

/**
 * Which day the business is living right now. Luxon counts 1 = Monday, the same order
 * `WEEKDAYS` uses, so a receptionist opening the panel from another country still reads
 * the salon's today and not her own.
 *
 * @param timeZone IANA zone of the business.
 */
export const toBusinessWeekday = (
  timeZone: string,
  now: Date = new Date()
): TWeekday => WEEKDAYS[DateTime.fromJSDate(now).setZone(timeZone).weekday - 1]
