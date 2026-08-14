import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranch, TUpdateBranchPayload } from '../../types'

interface IUpdateBranchArgs {
  id: string
  payload: TUpdateBranchPayload
}

export const updateBranch = async ({
  id,
  payload
}: IUpdateBranchArgs): Promise<IBranch> => {
  const response = await apiClient.patch<IBranch>(`/branches/${id}`, payload)
  return response.data
}

interface IUseUpdateBranchOptions {
  config?: MutationConfig<typeof updateBranch>
}

export const useUpdateBranch = ({
  config
}: IUseUpdateBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateBranch,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({ queryKey: ['branches'] })
      void queryClient.invalidateQueries({
        queryKey: ['branches', variables.id]
      })
      config?.onSuccess?.(...args)
    }
  })
}
