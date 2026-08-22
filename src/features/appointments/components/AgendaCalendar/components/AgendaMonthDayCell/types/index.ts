import type { MouseEvent } from 'react'

import type { IAgendaDayLoad } from '../../../utils/toMonthLoad/types'

export interface IAgendaMonthDayCellProps {
  /** The day number, already formatted by the library. */
  label: string
  date: Date
  /** A day of the neighbouring month, shown to complete the grid. */
  isOffRange: boolean
  isToday: boolean
  /** Absent means nobody is booked that day. */
  load?: IAgendaDayLoad
  onOpenDay: (event: MouseEvent<HTMLElement>) => void
}
