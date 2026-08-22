import type {
  IDayHours,
  TWeekday,
  TWeeklyHours
} from '@/types/schedule.types'

export interface IWeekStripDayDetail {
  /** The branch the shift belongs to. Omitted when there is only one to talk about. */
  label?: string
  hours: IDayHours | null
}

export interface IWeekStripProps {
  weeklyHours: TWeeklyHours
  /** Optional branch-level detail shown without collapsing distinct shifts into one range. */
  dayDetails?: Partial<Record<TWeekday, IWeekStripDayDetail[]>>
  // The day the business is standing on, marked with the only accent of the strip
  today?: TWeekday | null
  closedLabel: string
  /** Names the accented day inside its tooltip, e.g. "hoy". */
  todayLabel?: string
  // Drops the accent when the shift is not being offered any more
  isMuted?: boolean
  // What the seven letters are, for whoever is not looking at them
  label?: string
  className?: string
}
