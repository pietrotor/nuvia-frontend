import type { ComponentPropsWithoutRef } from 'react'

import type { IAgendaResource } from '../../../../../types'

export interface IAgendaResourceHeaderViewProps {
  resource: IAgendaResource
  isDense?: boolean
  isDragging?: boolean
  /** Present only on desktop when column reorder is enabled. */
  dragHandleProps?: ComponentPropsWithoutRef<'button'>
  onProfessionalSelect?: (professionalId: string) => void
}
