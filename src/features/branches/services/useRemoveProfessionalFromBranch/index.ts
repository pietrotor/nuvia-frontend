import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranchAssignment } from '../../types'

interface IRemoveProfessionalFromBranchArgs {
  branchId: string
  professionalId: string
}

export const removeProfessionalFromBranch = async ({
  branchId,
  professionalId
}: IRemoveProfessionalFromBranchArgs): Promise<IBranchAssignment> => {
  const response = await apiClient.delete<IBranchAssignment>(
    `/branches/${branchId}/professionals/${professionalId}`
  )
  return response.data
}

interface IUseRemoveProfessionalFromBranchOptions {
  config?: MutationConfig<typeof removeProfessionalFromBranch>
}

export const useRemoveProfessionalFromBranch = ({
  config
}: IUseRemoveProfessionalFromBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeProfessionalFromBranch,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({ queryKey: ['professionals'] })
      void queryClient.invalidateQueries({
        queryKey: ['branches', variables.branchId, 'professionals']
      })
      config?.onSuccess?.(...args)
    }
  })
}
