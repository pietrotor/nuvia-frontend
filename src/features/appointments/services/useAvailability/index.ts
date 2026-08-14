import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IAvailabilityParams, IAvailabilitySlot } from '../../types'

export const getAvailability = async (
  params: IAvailabilityParams
): Promise<IAvailabilitySlot[]> => {
  const response = await apiClient.get<IAvailabilitySlot[]>(
    '/appointments/availability',
    { params }
  )
  return response.data
}

interface IUseAvailabilityOptions {
  // Null until the form has a professional, a service and a day to ask about.
  params: IAvailabilityParams | null
  config?: QueryConfig<typeof getAvailability>
}

/**
 * The only source of free slots in the panel. It is the same calculator the agent answers
 * WhatsApp with, so the two can never offer different hours for the same day.
 */
export const useAvailability = ({
  params,
  config
}: IUseAvailabilityOptions) => {
  return useQuery({
    queryKey: ['availability', params],
    queryFn: () => getAvailability(params as IAvailabilityParams),
    enabled: Boolean(params),
    ...config
  })
}
