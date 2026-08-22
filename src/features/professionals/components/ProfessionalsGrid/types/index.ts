import type { ITeamRosterProfessional } from '@/features/professionals/types'
import type { TWeekday } from '@/types/schedule.types'

export interface IProfessionalsGridProps {
  professionals: ITeamRosterProfessional[]
  serviceNamesByProfessionalId: Map<string, string[]>
  /** Appointments today per professional id, or `null` while the day is unknown. */
  appointmentsByProfessionalId: Map<string, number> | null
  today: TWeekday
  selectedBranchId: string | null
  showBranches: boolean
  reactivatingProfessionalId?: string | null
  emptyTitle?: string
  emptyDescription?: string
  isLoading?: boolean
  onEdit: (professional: ITeamRosterProfessional) => void
  onDeactivate: (professional: ITeamRosterProfessional) => void
  onReactivate: (professional: ITeamRosterProfessional) => void
}
