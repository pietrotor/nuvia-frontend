import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type {
  INotificationSubscription,
  IUpsertNotificationPayload
} from '../../types'

export const upsertProfessionalNotification = async ({
  id,
  payload
}: {
  id: string
  payload: IUpsertNotificationPayload
}): Promise<INotificationSubscription> => {
  const response = await apiClient.put<INotificationSubscription>(
    `/professionals/${id}/notifications`,
    payload
  )
  return response.data
}

interface IUseUpsertProfessionalNotificationOptions {
  config?: MutationConfig<typeof upsertProfessionalNotification>
}

export const useUpsertProfessionalNotification = ({
  config
}: IUseUpsertProfessionalNotificationOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: upsertProfessionalNotification,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ['professionals', args[1].id, 'notifications']
      })
      config?.onSuccess?.(...args)
    }
  })
}
