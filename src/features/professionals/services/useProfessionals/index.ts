import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IProfessional } from '../../types'

export const getProfessionals = async (): Promise<IProfessional[]> => {
  const response = await apiClient.get<IProfessional[]>('/professionals')
  return response.data
}

interface IUseProfessionalsOptions {
  config?: QueryConfig<typeof getProfessionals>
}

export const useProfessionals = ({
  config
}: IUseProfessionalsOptions = {}) => {
  return useQuery({
    queryKey: ['professionals'],
    queryFn: getProfessionals,
    ...config
  })
}
