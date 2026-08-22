import type { IService } from '@/features/services'

import { canPerformService } from '../canPerformService'

interface IFilterProfessionalsByServicesInput<T> {
  professionals: T[]
  services: IService[]
  /** Empty means no service focus: the whole team stays. */
  serviceIds: string[]
}

/**
 * Columns for a service-focus on the agenda: keep whoever performs at least one of the
 * focused services. Same eligibility rule as drag-and-drop (`canPerformService`).
 */
export const filterProfessionalsByServices = <T extends { id: string }>({
  professionals,
  services,
  serviceIds
}: IFilterProfessionalsByServicesInput<T>): T[] => {
  if (serviceIds.length === 0) return professionals

  return professionals.filter(({ id }) =>
    serviceIds.some(serviceId =>
      canPerformService({ services, serviceId, professionalId: id })
    )
  )
}
