import type { IBranchProfessional } from '@/features/branches'
import type { TWeekday } from '@/types/schedule.types'

export interface IProfessionalCardProps {
  professional: IBranchProfessional
  serviceNames: string[]
  today: TWeekday
  /** Appointments booked for today. `null` while the day is still being counted. */
  appointmentsToday: number | null
  onEdit: () => void
  onDeactivate: () => void
}
