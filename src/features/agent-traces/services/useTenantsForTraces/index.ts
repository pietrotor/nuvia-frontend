import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { ITenantOption } from '../../types'
import type { IUseTenantsForTracesOptions } from './types'

export const getTenantsForTraces = async (): Promise<ITenantOption[]> => {
  const response = await apiClient.get<ITenantOption[]>('/tenants')
  return response.data
}

export const useTenantsForTraces = ({
  config
}: IUseTenantsForTracesOptions = {}) => {
  return useQuery({
    queryKey: ['tenants', 'agent-traces'],
    queryFn: getTenantsForTraces,
    ...config
  })
}
