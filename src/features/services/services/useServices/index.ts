import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IService } from '../../types'

export const getServices = async (): Promise<IService[]> => {
  const response = await apiClient.get<IService[]>('/services')
  return response.data
}

interface IUseServicesOptions {
  config?: QueryConfig<typeof getServices>
}

export const useServices = ({ config }: IUseServicesOptions = {}) => {
  return useQuery({
    queryKey: ['services'],
    queryFn: getServices,
    ...config
  })
}
