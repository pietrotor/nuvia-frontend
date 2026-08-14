export interface IDayHours {
  start: string
  end: string
}

export type TWeekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

/** A day with no shift is a day the door stays closed, hence null and not an empty range. */
export type TWeeklyHours = Record<TWeekday, IDayHours | null>

export const WEEKDAYS: TWeekday[] = [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun'
]
