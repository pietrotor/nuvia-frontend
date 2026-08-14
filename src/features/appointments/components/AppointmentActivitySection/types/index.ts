import type { IAppointment } from '../../../types'

export type TAppointmentPerspective = 'client' | 'professional'

export interface IAppointmentActivitySectionProps {
  appointments: IAppointment[]
  timeZone: string
  /** Which side of the appointment the ficha already knows, so the row shows the other. */
  perspective: TAppointmentPerspective
  isLoading?: boolean
  emptyTitle: string
  emptyDescription: string
  /** Opens the appointment. Without it the rows stay plain text. */
  onSelect?: (appointment: IAppointment) => void
}
