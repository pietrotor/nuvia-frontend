import type { TAppointmentPerspective } from '../../components/AppointmentListRow/types'
import { AGENDA_COPY } from '../../constants'
import type { IAppointment } from '../../types'

/** The person the ficha is not about: a client's ficha names the professional, and back. */
export const appointmentCounterpart = (
  appointment: IAppointment,
  perspective: TAppointmentPerspective
) =>
  perspective === 'client'
    ? appointment.professional.name
    : (appointment.client.name ?? AGENDA_COPY.unnamedClient)
