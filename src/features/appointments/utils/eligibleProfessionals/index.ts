import type { IService } from '@/features/services'

import { canPerformService } from '../canPerformService'

interface IEligibleProfessionalsInput<T> {
  professionals: T[]
  services: IService[]
  serviceId: string
}

/**
 * The people who can actually take an appointment of this service. Offering the rest ends
 * in a change the API refuses, so they are never on the list to begin with.
 */
export const eligibleProfessionals = <T extends { id: string }>({
  professionals,
  services,
  serviceId
}: IEligibleProfessionalsInput<T>): T[] =>
  professionals.filter(({ id }) =>
    canPerformService({ services, serviceId, professionalId: id })
  )
