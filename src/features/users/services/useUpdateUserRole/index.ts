import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ITenantUser, IUpdateUserRolePayload } from '../../types'

interface IUpdateUserRoleArgs {
  id: string
  payload: IUpdateUserRolePayload
}

export const updateUserRole = async ({
  id,
  payload
}: IUpdateUserRoleArgs): Promise<ITenantUser> => {
  const response = await apiClient.patch<ITenantUser>(`/users/${id}/role`, payload)
  return response.data
}

interface IUseUpdateUserRoleOptions {
  config?: MutationConfig<typeof updateUserRole>
}

export const useUpdateUserRole = ({
  config
}: IUseUpdateUserRoleOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUserRole,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['users'] })
      config?.onSuccess?.(...args)
    }
  })
}
