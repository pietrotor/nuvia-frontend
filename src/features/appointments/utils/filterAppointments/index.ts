import { RELEASED_SLOT_STATUSES } from '../../constants'
import {
  AgendaStatusFilterEnum,
  type IAppointment,
  type TAgendaStatusFilter
} from '../../types'

interface IFilterAppointmentsInput {
  appointments: IAppointment[]
  status: TAgendaStatusFilter
  // Undefined means every service.
  serviceId?: string
}

const matchesStatus = (
  appointment: IAppointment,
  status: TAgendaStatusFilter
): boolean => {
  if (status === AgendaStatusFilterEnum.ALL) return true

  if (status === AgendaStatusFilterEnum.ACTIVE) {
    return !RELEASED_SLOT_STATUSES.includes(appointment.status)
  }

  return appointment.status === status
}

/**
 * Narrows the range already in cache. Doing it here instead of on the API keeps toggling a
 * filter instant, and the professional filter stays server side because it also decides
 * which columns the day view draws.
 */
export const filterAppointments = ({
  appointments,
  status,
  serviceId
}: IFilterAppointmentsInput): IAppointment[] =>
  appointments.filter(
    appointment =>
      matchesStatus(appointment, status) &&
      (!serviceId || appointment.service.id === serviceId)
  )
