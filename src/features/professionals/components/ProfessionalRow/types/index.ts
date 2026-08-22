import type { ITeamRosterProfessional } from '@/features/professionals/types'
import type { TWeekday } from '@/types/schedule.types'

export interface IProfessionalRowProps {
  professional: ITeamRosterProfessional
  serviceNames: string[]
  today: TWeekday
  /** Appointments booked for today. `null` while the day is still being counted. */
  appointmentsToday: number | null
  /** Only worth saying where someone works when the business has more than one place. */
  showBranches: boolean
  selectedBranchId: string | null
  isReactivating?: boolean
  onEdit: () => void
  onDeactivate: () => void
  onReactivate: () => void
}
