import type { IAppointment } from '@/features/appointments/types'
import type { IAppointmentHistoryCounts } from '@/features/appointments/utils/summarizeAppointmentHistory'
import type { IDayHours } from '@/types/schedule.types'

export interface IProfessionalKeyFactsProps {
  isActive: boolean
  /** `null` when she does not work today (or is off the book). */
  todayShift: IDayHours | null
  /** `null` while the day is still being counted: a wrong "0 citas" is worse than none. */
  todayLoad: number | null
  upcoming: IAppointment[]
  counts: IAppointmentHistoryCounts
  timeZone: string
}
