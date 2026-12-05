import type { IAppointment } from '../../../types'

/** Which side of the appointment the ficha already knows, so the row names the other. */
export type TAppointmentPerspective = 'client' | 'professional'

export interface IAppointmentListRowProps {
  appointment: IAppointment
  perspective: TAppointmentPerspective
  timeZone: string
  onSelect: (appointment: IAppointment) => void
}

export interface IAppointmentStatusPillProps {
  appointment: IAppointment
}
