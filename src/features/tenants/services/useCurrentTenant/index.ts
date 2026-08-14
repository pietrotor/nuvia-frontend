import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { ITenant } from '../../types'

export const getCurrentTenant = async (): Promise<ITenant> => {
  const response = await apiClient.get<ITenant>('/tenants/me')
  return response.data
}

interface IUseCurrentTenantOptions {
  config?: QueryConfig<typeof getCurrentTenant>
}

export const useCurrentTenant = ({
  config
}: IUseCurrentTenantOptions = {}) => {
  return useQuery({
    queryKey: ['current-tenant'],
    queryFn: getCurrentTenant,
    ...config
  })
}
