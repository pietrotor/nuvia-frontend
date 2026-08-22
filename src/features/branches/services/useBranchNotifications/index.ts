import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { INotificationSettings } from '../../types'

export const getBranchNotifications = async (
  id: string
): Promise<INotificationSettings> => {
  const response = await apiClient.get<INotificationSettings>(
    `/branches/${id}/notifications`
  )
  return response.data
}

interface IUseBranchNotificationsOptions {
  id?: string | null
  enabled?: boolean
  config?: QueryConfig<typeof getBranchNotifications>
}

export const useBranchNotifications = ({
  id,
  enabled = true,
  config
}: IUseBranchNotificationsOptions) => {
  return useQuery({
    queryKey: ['branches', id, 'notifications'],
    queryFn: () => getBranchNotifications(id!),
    enabled: enabled && Boolean(id),
    ...config
  })
}
