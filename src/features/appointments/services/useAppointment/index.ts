import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IAppointment } from '../../types'

export const getAppointment = async (id: string): Promise<IAppointment> => {
  const response = await apiClient.get<IAppointment>(`/appointments/${id}`)
  return response.data
}

interface IUseAppointmentOptions {
  // Null closes the detail: nothing is fetched until there is an appointment to show.
  id: string | null
  config?: QueryConfig<typeof getAppointment>
}

/**
 * Reads a single appointment so a shared link opens straight on its detail, even when the
 * appointment falls outside the range currently loaded in the grid.
 */
export const useAppointment = ({ id, config }: IUseAppointmentOptions) => {
  return useQuery({
    queryKey: ['appointment', id],
    queryFn: () => getAppointment(id as string),
    enabled: Boolean(id),
    ...config
  })
}
