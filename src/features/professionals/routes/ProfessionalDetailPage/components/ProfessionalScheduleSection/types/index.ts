import type { TWeeklyHours } from '@/types/schedule.types'

export interface IProfessionalScheduleSectionProps {
  branchId: string | null
  professionalId: string
  weeklyHours: TWeeklyHours | null
  isLoading: boolean
}
