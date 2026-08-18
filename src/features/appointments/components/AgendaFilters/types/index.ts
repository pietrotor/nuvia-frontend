import type { IProfessional } from '@/features/professionals'
import type { IService } from '@/features/services'

/** What this drawer decides. Statuses live in `AgendaStatusFilter`, next to the legend. */
export interface IAgendaFilterSelection {
  professionalIds: string[]
  serviceIds: string[]
}

export interface IAgendaFiltersProps extends IAgendaFilterSelection {
  professionals: IProfessional[]
  services: IService[]
  onProfessionalIdsChange: (professionalIds: string[]) => void
  onServiceIdsChange: (serviceIds: string[]) => void
  onApply: (values: IAgendaFilterSelection) => void
}
