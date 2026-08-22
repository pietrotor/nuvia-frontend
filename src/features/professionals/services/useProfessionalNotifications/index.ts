import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { INotificationSettings } from '../../types'

export const getProfessionalNotifications = async (
  id: string
): Promise<INotificationSettings> => {
  const response = await apiClient.get<INotificationSettings>(
    `/professionals/${id}/notifications`
  )
  return response.data
}

interface IUseProfessionalNotificationsOptions {
  id?: string | null
  enabled?: boolean
  config?: QueryConfig<typeof getProfessionalNotifications>
}

export const useProfessionalNotifications = ({
  id,
  enabled = true,
  config
}: IUseProfessionalNotificationsOptions) => {
  return useQuery({
    queryKey: ['professionals', id, 'notifications'],
    queryFn: () => getProfessionalNotifications(id!),
    enabled: enabled && Boolean(id),
    ...config
  })
}
