import type { IWeekStripDayDetail } from '../../../types'

export interface IWeekStripDayDetailsProps {
  dayLabel: string
  details: IWeekStripDayDetail[]
  closedLabel: string
  /** Marks the day the business is standing on, when it is this one. */
  todayLabel?: string
}
