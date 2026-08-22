import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export const disableBranchNotificationObserver = async ({
  branchId,
  subscriptionId
}: {
  branchId: string
  subscriptionId: string
}): Promise<void> => {
  await apiClient.delete(
    `/branches/${branchId}/notifications/${subscriptionId}`
  )
}

interface IUseDisableBranchNotificationObserverOptions {
  config?: MutationConfig<typeof disableBranchNotificationObserver>
}

export const useDisableBranchNotificationObserver = ({
  config
}: IUseDisableBranchNotificationObserverOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: disableBranchNotificationObserver,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ['branches', args[1].branchId, 'notifications']
      })
      config?.onSuccess?.(...args)
    }
  })
}
