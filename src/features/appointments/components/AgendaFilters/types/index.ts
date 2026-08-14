import type { IProfessional } from '@/features/professionals'
import type { IService } from '@/features/services'

import type {
  AppointmentStatusEnum,
  IAgendaFilterValues
} from '../../../types'

export interface IAgendaFiltersProps {
  professionals: IProfessional[]
  services: IService[]
  professionalIds: string[]
  serviceIds: string[]
  statuses: AppointmentStatusEnum[]
  onProfessionalIdsChange: (professionalIds: string[]) => void
  onServiceIdsChange: (serviceIds: string[]) => void
  onStatusesChange: (statuses: AppointmentStatusEnum[]) => void
  onApply: (values: IAgendaFilterValues) => void
}
