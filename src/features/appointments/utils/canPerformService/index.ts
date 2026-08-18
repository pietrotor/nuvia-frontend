import type { IService } from '@/features/services'

interface ICanPerformServiceInput {
  services: IService[]
  serviceId: string
  professionalId: string
}

/**
 * Whether the catalogue says this professional performs this service. A service the panel
 * has not loaded yet, or one already retired from the catalogue, answers yes: this only
 * spares the owner an attempt that would be refused, and the API is what decides.
 */
export const canPerformService = ({
  services,
  serviceId,
  professionalId
}: ICanPerformServiceInput): boolean => {
  const service = services.find(({ id }) => id === serviceId)
  if (!service) return true

  return service.professionalIds.includes(professionalId)
}
