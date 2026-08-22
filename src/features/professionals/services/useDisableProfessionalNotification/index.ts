import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export const disableProfessionalNotification = async (
  id: string
): Promise<void> => {
  await apiClient.delete(`/professionals/${id}/notifications`)
}

interface IUseDisableProfessionalNotificationOptions {
  config?: MutationConfig<typeof disableProfessionalNotification>
}

export const useDisableProfessionalNotification = ({
  config
}: IUseDisableProfessionalNotificationOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: disableProfessionalNotification,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ['professionals', args[1], 'notifications']
      })
      config?.onSuccess?.(...args)
    }
  })
}
