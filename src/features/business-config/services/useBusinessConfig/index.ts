import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBusinessConfig } from '../../types'

export const getBusinessConfig = async (): Promise<IBusinessConfig> => {
  const response = await apiClient.get<IBusinessConfig>('/business-config')
  return response.data
}

interface IUseBusinessConfigOptions {
  config?: QueryConfig<typeof getBusinessConfig>
}

export const useBusinessConfig = ({
  config
}: IUseBusinessConfigOptions = {}) => {
  return useQuery({
    queryKey: ['business-config'],
    queryFn: getBusinessConfig,
    ...config
  })
}
