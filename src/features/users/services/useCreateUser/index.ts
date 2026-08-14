import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ICreateUserPayload, ITenantUser } from '../../types'

export const createUser = async (
  payload: ICreateUserPayload
): Promise<ITenantUser> => {
  const response = await apiClient.post<ITenantUser>('/users', payload)
  return response.data
}

interface IUseCreateUserOptions {
  config?: MutationConfig<typeof createUser>
}

export const useCreateUser = ({ config }: IUseCreateUserOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createUser,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['users'] })
      config?.onSuccess?.(...args)
    }
  })
}
