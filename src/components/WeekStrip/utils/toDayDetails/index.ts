import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'

import type { IWeekStripDayDetail } from '../../types'

/**
 * One tooltip shape for every case: when nobody hands per-branch shifts, the day still
 * becomes a single unlabelled detail instead of a different kind of tooltip.
 */
export const toDayDetails = (
  day: TWeekday,
  weeklyHours: TWeeklyHours,
  dayDetails?: Partial<Record<TWeekday, IWeekStripDayDetail[]>>
): IWeekStripDayDetail[] => {
  const details = dayDetails?.[day] ?? []

  if (details.length > 1) return details

  return [{ hours: details[0]?.hours ?? weeklyHours[day] }]
}
