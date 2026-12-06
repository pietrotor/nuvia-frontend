import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IProfessionalCalendarConnection } from '../../types'

export const getProfessionalCalendarConnection = async (
  id: string
): Promise<IProfessionalCalendarConnection> => {
  const response = await apiClient.get<IProfessionalCalendarConnection>(
    `/professionals/${id}/calendar-connection`
  )
  return response.data
}

interface IUseProfessionalCalendarConnectionOptions {
  id?: string | null
  enabled?: boolean
  config?: QueryConfig<typeof getProfessionalCalendarConnection>
}

export const useProfessionalCalendarConnection = ({
  id,
  enabled = true,
  config
}: IUseProfessionalCalendarConnectionOptions) => {
  return useQuery({
    queryKey: ['professionals', id, 'calendar-connection'],
    queryFn: () => getProfessionalCalendarConnection(id!),
    enabled: enabled && Boolean(id),
    ...config
  })
}
