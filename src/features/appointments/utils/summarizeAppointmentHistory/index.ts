import {
  AppointmentStatusEnum,
  type IAppointment
} from '@/features/appointments'

export interface IAppointmentHistoryCounts {
  attended: number
  noShow: number
  cancelled: number
  upcoming: number
  total: number
}

const UPCOMING = new Set([
  AppointmentStatusEnum.PENDING_DEPOSIT,
  AppointmentStatusEnum.CONFIRMED
])

/**
 * Buckets the history a ficha shows: attended / plantón / cancelled, plus what is still
 * on the calendar. Released seats are history of a free hour, not a visit — they stay
 * out of the summary numbers.
 */
export const summarizeAppointmentHistory = (
  appointments: IAppointment[]
): IAppointmentHistoryCounts => {
  let attended = 0
  let noShow = 0
  let cancelled = 0
  let upcoming = 0

  for (const appointment of appointments) {
    switch (appointment.status) {
      case AppointmentStatusEnum.ATTENDED:
        attended += 1
        break
      case AppointmentStatusEnum.NO_SHOW:
        noShow += 1
        break
      case AppointmentStatusEnum.CANCELLED:
        cancelled += 1
        break
      default:
        if (UPCOMING.has(appointment.status)) upcoming += 1
    }
  }

  return {
    attended,
    noShow,
    cancelled,
    upcoming,
    total: appointments.length
  }
}
