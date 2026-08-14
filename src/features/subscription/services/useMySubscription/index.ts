import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IMySubscription } from '../../types'

export const getMySubscription = async (): Promise<IMySubscription> => {
  const response = await apiClient.get<IMySubscription>('/subscriptions/me')
  return response.data
}

interface IUseMySubscriptionOptions {
  config?: QueryConfig<typeof getMySubscription>
}

export const useMySubscription = ({
  config
}: IUseMySubscriptionOptions = {}) => {
  return useQuery({
    queryKey: ['subscription', 'me'],
    queryFn: getMySubscription,
    ...config
  })
}
