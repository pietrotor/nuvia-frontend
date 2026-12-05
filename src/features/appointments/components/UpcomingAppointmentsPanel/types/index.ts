import type { ReactNode } from 'react'

import type { IAppointment } from '../../../types'
import type { TAppointmentPerspective } from '../../AppointmentListRow/types'

export interface IUpcomingAppointmentsPanelProps {
  upcoming: IAppointment[]
  perspective: TAppointmentPerspective
  timeZone: string
  emptyTitle: string
  emptyDescription: string
  /** The way to fix an empty agenda (write to the client, open the agenda…). */
  emptyAction?: ReactNode
  onSelect: (appointment: IAppointment) => void
}
