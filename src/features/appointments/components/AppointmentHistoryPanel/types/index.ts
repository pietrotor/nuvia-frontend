import type { IAppointment } from '../../../types'
import type { IAppointmentMonthGroup } from '../../../utils/splitAppointmentHistory'
import type { TAppointmentPerspective } from '../../AppointmentListRow/types'

export interface IAppointmentHistoryPanelProps {
  past: IAppointmentMonthGroup[]
  perspective: TAppointmentPerspective
  timeZone: string
  emptyTitle: string
  emptyDescription: string
  onSelect: (appointment: IAppointment) => void
}
