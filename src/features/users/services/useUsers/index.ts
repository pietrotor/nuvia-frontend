import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { ITenantUser } from '../../types'

export const getUsers = async (): Promise<ITenantUser[]> => {
  const response = await apiClient.get<ITenantUser[]>('/users')
  return response.data
}

interface IUseUsersOptions {
  config?: QueryConfig<typeof getUsers>
}

export const useUsers = ({ config }: IUseUsersOptions = {}) => {
  return useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
    ...config
  })
}
