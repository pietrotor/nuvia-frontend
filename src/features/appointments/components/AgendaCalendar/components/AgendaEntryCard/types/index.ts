import type { IAgendaEntry } from '../../../types'

export interface IAgendaEntryCardProps {
  event: IAgendaEntry
  /** When the grid mixes professionals in one column, the card names who serves. */
  showProfessional?: boolean
  /** Narrow columns: the name of the client wins over the status pill. */
  isDense?: boolean
}
