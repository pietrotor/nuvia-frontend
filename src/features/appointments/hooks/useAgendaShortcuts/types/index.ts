import type { AgendaViewEnum } from '../../../types'

export interface IUseAgendaShortcutsInput {
  date: Date
  view: AgendaViewEnum
  /** Timezone of the business, so "today" is the salon's day and not the device's. */
  timeZone: string
  /** Off while the grid has nothing to walk through. */
  isEnabled?: boolean
  onDateChange: (next: Date) => void
  onViewChange: (next: AgendaViewEnum) => void
  onNewAppointment: () => void
}
