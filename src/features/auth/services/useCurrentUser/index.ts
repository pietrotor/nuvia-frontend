import { useQuery } from '@tanstack/react-query'

import { edunoClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IUser } from '../../types'

export const getCurrentUser = async (): Promise<IUser> => {
  const response = await edunoClient.get<IUser>(
    '/api/v1/users/auth/check-status'
  )
  return response.data
}

interface IUseCurrentUserOptions {
  config?: QueryConfig<typeof getCurrentUser>
}

export const useCurrentUser = ({ config }: IUseCurrentUserOptions = {}) => {
  return useQuery({
    queryKey: ['current-user'],
    queryFn: getCurrentUser,
    ...config
  })
}
