import type { IBranchProfessional } from '@/features/branches'
import type { TWeekday } from '@/types/schedule.types'

export interface IProfessionalsGridProps {
  professionals: IBranchProfessional[]
  serviceNamesByProfessionalId: Map<string, string[]>
  /** Appointments today per professional id, or `null` while the day is unknown. */
  appointmentsByProfessionalId: Map<string, number> | null
  today: TWeekday
  isLoading?: boolean
  onEdit: (professional: IBranchProfessional) => void
  onDeactivate: (professional: IBranchProfessional) => void
}
