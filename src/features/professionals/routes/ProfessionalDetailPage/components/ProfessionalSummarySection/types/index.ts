import type { IAppointment } from '@/features/appointments'
import type { IAppointmentHistoryCounts } from '@/features/appointments/utils/summarizeAppointmentHistory'
import type { TWeeklyHours } from '@/types/schedule.types'

export interface IProfessionalSummarySectionProps {
  weeklyHours: TWeeklyHours | null
  isScheduleLoading: boolean
  appointments: IAppointment[]
  counts: IAppointmentHistoryCounts
  timeZone: string
  isLoading: boolean
  onSelectAppointment: (appointment: IAppointment) => void
}
