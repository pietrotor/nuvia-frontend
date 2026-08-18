import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'

export interface IWeekStripProps {
  weeklyHours: TWeeklyHours
  // The day the business is standing on, marked with the only accent of the strip
  today?: TWeekday | null
  closedLabel: string
  // Drops the accent when the shift is not being offered any more
  isMuted?: boolean
  // What the seven letters are, for whoever is not looking at them
  label?: string
  className?: string
}
