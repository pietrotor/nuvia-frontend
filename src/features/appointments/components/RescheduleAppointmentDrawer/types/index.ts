import type { IProfessional } from '@/features/professionals'
import type { IService } from '@/features/services'

import type {
  IAppointment,
  IRescheduleAppointmentPayload
} from '../../../types'

export interface IRescheduleAppointmentDrawerProps {
  appointment: IAppointment
  professionals: IProfessional[]
  /** Catalogue the drawer reads to know who performs the service of this appointment. */
  services: IService[]
  timeZone: string
  /** Branch the free hours are read from. Undefined lets the API resolve the only one. */
  branchId?: string
  isPending: boolean
  onSubmit: (payload: IRescheduleAppointmentPayload) => void
  onClose: () => void
}
