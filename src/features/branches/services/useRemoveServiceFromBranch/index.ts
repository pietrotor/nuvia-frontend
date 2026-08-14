import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranchServiceOffer } from '../../types'

interface IRemoveServiceFromBranchArgs {
  branchId: string
  serviceId: string
}

export const removeServiceFromBranch = async ({
  branchId,
  serviceId
}: IRemoveServiceFromBranchArgs): Promise<IBranchServiceOffer> => {
  const response = await apiClient.delete<IBranchServiceOffer>(
    `/branches/${branchId}/services/${serviceId}`
  )
  return response.data
}

interface IUseRemoveServiceFromBranchOptions {
  config?: MutationConfig<typeof removeServiceFromBranch>
}

export const useRemoveServiceFromBranch = ({
  config
}: IUseRemoveServiceFromBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeServiceFromBranch,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({
        queryKey: ['branches', variables.branchId, 'services']
      })
      config?.onSuccess?.(...args)
    }
  })
}
