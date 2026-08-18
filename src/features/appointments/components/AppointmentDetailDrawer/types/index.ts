import type { IProfessional } from '@/features/professionals'
import type { IService } from '@/features/services'

import type { IAppointment } from '../../../types'

export interface IAppointmentDetailDrawerProps {
  /** Null keeps the drawer closed: the agenda owns the selection. */
  appointment: IAppointment | null
  /** The team, so the appointment can be handed to somebody else while rescheduling. */
  professionals: IProfessional[]
  /** Catalogue, so rescheduling only offers who performs the service. */
  services: IService[]
  timeZone: string
  /** Branch the free hours are read from while rescheduling. */
  branchId?: string
  /** True while the appointment behind a shared link is still being read. */
  isLoading?: boolean
  onClose: () => void
}
