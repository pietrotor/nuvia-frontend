import type { AppointmentStatusEnum } from '../../../types'

export interface IAgendaStatusFilterProps {
  /** Empty means no restriction: the grid shows the active statuses. */
  statuses: AppointmentStatusEnum[]
  onStatusesChange: (next: AppointmentStatusEnum[]) => void
}
