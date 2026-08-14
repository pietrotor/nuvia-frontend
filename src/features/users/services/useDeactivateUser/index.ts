import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ITenantUser } from '../../types'

export const deactivateUser = async (id: string): Promise<ITenantUser> => {
  const response = await apiClient.delete<ITenantUser>(`/users/${id}`)
  return response.data
}

interface IUseDeactivateUserOptions {
  config?: MutationConfig<typeof deactivateUser>
}

export const useDeactivateUser = ({
  config
}: IUseDeactivateUserOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deactivateUser,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['users'] })
      config?.onSuccess?.(...args)
    }
  })
}
