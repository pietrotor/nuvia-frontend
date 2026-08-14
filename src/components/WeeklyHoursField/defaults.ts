import type { TWeeklyHours } from '@/types/schedule.types'

export const DEFAULT_WEEKLY_HOURS: TWeeklyHours = {
  mon: { start: '09:00', end: '19:00' },
  tue: { start: '09:00', end: '19:00' },
  wed: { start: '09:00', end: '19:00' },
  thu: { start: '09:00', end: '19:00' },
  fri: { start: '09:00', end: '19:00' },
  sat: { start: '09:00', end: '14:00' },
  sun: null
}
