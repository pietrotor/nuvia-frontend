import type { ReactNode } from 'react'

import type { IAgendaEntry } from '../../../types'

export interface IAgendaEntryTooltipProps {
  event: IAgendaEntry
  /** The card the grid drew for this entry, which becomes the hover target. */
  children: ReactNode
}
