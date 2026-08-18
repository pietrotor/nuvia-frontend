import type { IAgendaResource } from '../../../types'

export interface IAgendaResourceHeaderProps {
  /** The column: the professional and the snapshot the preview shows, already computed. */
  resource: IAgendaResource
  /** Set once the team no longer fits on screen: the header gives up size for width. */
  isDense?: boolean
  /** Enables the desktop grip that reorders day-view columns. */
  sortable?: boolean
  /** Filters the day view to this professional and reflects it in the URL. */
  onProfessionalSelect?: (professionalId: string) => void
}
