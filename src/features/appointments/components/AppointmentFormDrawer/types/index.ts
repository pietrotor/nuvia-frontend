import type { IProfessional } from '@/features/professionals'
import type { IService } from '@/features/services'

import type { IAppointmentFormOrigin } from '../../../hooks/useAppointmentForm'

export interface IAppointmentFormDrawerProps {
  services: IService[]
  professionals: IProfessional[]
  timeZone: string
  /** Branch the appointment is booked at. Undefined lets the API resolve the only one. */
  branchId?: string
  /**
   * Where the drawer was opened from: an empty slot of the grid brings the day, column
   * and start time; the "Nueva cita" button brings only the day on screen.
   */
  origin: IAppointmentFormOrigin
  onClose: () => void
}

export interface ILockedSlotSummaryProps {
  professional?: IProfessional
  /** Day on screen, used while the selection carries no hour yet. */
  date: Date
  startsAt: string | null
  timeZone: string
}
