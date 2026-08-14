import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'
import { WEEKDAYS } from '@/types/schedule.types'
import { WEEKDAY_SHORT } from '@/utils/constants/weekdays'

/**
 * Compact summary for table cells. Collapses consecutive days that share the same shift
 * into a range ("Lun a Vie 09:00 a 19:00"). A fully closed week reads as "Cerrado".
 */
export const formatWeeklyHours = (hours: TWeeklyHours): string => {
  const openDays = WEEKDAYS.filter(day => hours[day] !== null)

  if (openDays.length === 0) return 'Cerrado'

  type TGroup = { days: TWeekday[]; start: string; end: string }
  const groups: TGroup[] = []

  for (const day of openDays) {
    const shift = hours[day]
    if (!shift) continue

    const last = groups[groups.length - 1]
    const previousDay = last?.days[last.days.length - 1]
    const isConsecutive =
      previousDay &&
      WEEKDAYS.indexOf(day) === WEEKDAYS.indexOf(previousDay) + 1 &&
      last.start === shift.start &&
      last.end === shift.end

    if (isConsecutive && last) {
      last.days.push(day)
    } else {
      groups.push({ days: [day], start: shift.start, end: shift.end })
    }
  }

  return groups
    .map(group => {
      const dayLabel =
        group.days.length === 1
          ? WEEKDAY_SHORT[group.days[0]]
          : `${WEEKDAY_SHORT[group.days[0]]} a ${WEEKDAY_SHORT[group.days[group.days.length - 1]]}`

      return `${dayLabel} ${group.start} a ${group.end}`
    })
    .join(' · ')
}
