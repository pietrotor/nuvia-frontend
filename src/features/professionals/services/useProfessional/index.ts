import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IProfessional } from '../../types'

export const getProfessional = async (id: string): Promise<IProfessional> => {
  const response = await apiClient.get<IProfessional>(`/professionals/${id}`)
  return response.data
}

interface IUseProfessionalOptions {
  id?: string | null
  enabled?: boolean
  config?: QueryConfig<typeof getProfessional>
}

export const useProfessional = ({
  id,
  enabled = true,
  config
}: IUseProfessionalOptions) => {
  return useQuery({
    queryKey: ['professional', id],
    queryFn: () => getProfessional(id!),
    enabled: enabled && Boolean(id),
    ...config
  })
}
