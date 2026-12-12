import type { IService } from '@/features/services'
import type { TWeekday, TWeeklyHours } from '@/types/schedule.types'

export interface IProfessionalSideColumnProps {
  professionalId: string
  weeklyHours: TWeeklyHours | null
  isScheduleLoading: boolean
  branchName: string | null
  today: TWeekday
  services: IService[]
  isServicesLoading: boolean
  /** Opens the professional drawer, which is where the week is edited. */
  onEditSchedule?: () => void
  onOpenSettings: () => void
}
