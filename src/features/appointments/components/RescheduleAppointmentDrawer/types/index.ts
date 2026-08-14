import type { IProfessional } from '@/features/professionals'

import type {
  IAppointment,
  IRescheduleAppointmentPayload
} from '../../../types'

export interface IRescheduleAppointmentDrawerProps {
  appointment: IAppointment
  professionals: IProfessional[]
  timeZone: string
  /** Branch the free hours are read from. Undefined lets the API resolve the only one. */
  branchId?: string
  isPending: boolean
  onSubmit: (payload: IRescheduleAppointmentPayload) => void
  onClose: () => void
}
