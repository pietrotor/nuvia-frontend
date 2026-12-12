import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export const disconnectProfessionalCalendarConnection = async (
  id: string
): Promise<void> => {
  await apiClient.delete(`/professionals/${id}/calendar-connection`)
}

interface IUseDisconnectProfessionalCalendarConnectionOptions {
  config?: MutationConfig<typeof disconnectProfessionalCalendarConnection>
}

export const useDisconnectProfessionalCalendarConnection = ({
  config
}: IUseDisconnectProfessionalCalendarConnectionOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: disconnectProfessionalCalendarConnection,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ['professionals', args[1], 'calendar-connection']
      })
      config?.onSuccess?.(...args)
    }
  })
}
