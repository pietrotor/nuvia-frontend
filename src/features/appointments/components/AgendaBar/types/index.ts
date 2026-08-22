import type { ReactNode } from 'react'

import type { AgendaViewEnum } from '../../../types'

export interface IAgendaBarProps {
  date: Date
  view: AgendaViewEnum
  /** The clock the shift runs on, not the one on the device. */
  timeZone: string
  /** How full the period on screen is. Sits with the date because it describes it. */
  summary: string
  onDateChange: (date: Date) => void
  onViewChange: (view: AgendaViewEnum) => void
  /** Where the agenda is operating, such as the active branch. */
  context?: ReactNode
  /** What narrows the grid: statuses, professionals and services. */
  filters?: ReactNode
  /** Rare controls that change how the grid is arranged. */
  layout?: ReactNode
  /** The one thing somebody came here to do. */
  action?: ReactNode
}
