import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IUser } from '../../types'

/** Shared so a fresh login can overwrite whatever the previous session left cached here. */
export const CURRENT_USER_QUERY_KEY = ['current-user']

export const getCurrentUser = async (): Promise<IUser> => {
  const response = await apiClient.get<IUser>('/auth/me')
  return response.data
}

interface IUseCurrentUserOptions {
  config?: QueryConfig<typeof getCurrentUser>
}

export const useCurrentUser = ({ config }: IUseCurrentUserOptions = {}) => {
  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: getCurrentUser,
    ...config
  })
}
