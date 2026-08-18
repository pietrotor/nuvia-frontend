import { AgendaResourceHeaderView } from './components/AgendaResourceHeaderView'
import { SortableAgendaResourceHeader } from './components/SortableAgendaResourceHeader'
import type { IAgendaResourceHeaderProps } from './types'

/**
 * Day-view column header that opens an operational preview of the professional.
 * When `sortable` is on, a desktop-only grip reorders the columns.
 */
export const AgendaResourceHeader = ({
  sortable = false,
  ...props
}: IAgendaResourceHeaderProps) => {
  if (sortable) {
    return <SortableAgendaResourceHeader {...props} />
  }

  return <AgendaResourceHeaderView {...props} />
}
