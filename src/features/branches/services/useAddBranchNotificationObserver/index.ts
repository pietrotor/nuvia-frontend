import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type {
  INotificationSubscription,
  IUpsertNotificationPayload
} from '../../types'

export const addBranchNotificationObserver = async ({
  branchId,
  payload
}: {
  branchId: string
  payload: IUpsertNotificationPayload
}): Promise<INotificationSubscription> => {
  const response = await apiClient.post<INotificationSubscription>(
    `/branches/${branchId}/notifications`,
    payload
  )
  return response.data
}

interface IUseAddBranchNotificationObserverOptions {
  config?: MutationConfig<typeof addBranchNotificationObserver>
}

export const useAddBranchNotificationObserver = ({
  config
}: IUseAddBranchNotificationObserverOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addBranchNotificationObserver,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ['branches', args[1].branchId, 'notifications']
      })
      config?.onSuccess?.(...args)
    }
  })
}
