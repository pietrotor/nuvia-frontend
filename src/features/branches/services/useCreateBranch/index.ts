import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranch, ICreateBranchPayload } from '../../types'

export const createBranch = async (
  payload: ICreateBranchPayload
): Promise<IBranch> => {
  const response = await apiClient.post<IBranch>('/branches', payload)
  return response.data
}

interface IUseCreateBranchOptions {
  config?: MutationConfig<typeof createBranch>
}

export const useCreateBranch = ({
  config
}: IUseCreateBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBranch,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['branches'] })
      config?.onSuccess?.(...args)
    }
  })
}
