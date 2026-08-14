import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'
import type { TWeeklyHours } from '@/types/schedule.types'

import type { IBranchAssignment } from '../../types'

interface IAssignProfessionalToBranchPayload {
  weeklyHours: TWeeklyHours
  isActive?: boolean
}

interface IAssignProfessionalToBranchArgs {
  branchId: string
  professionalId: string
  payload: IAssignProfessionalToBranchPayload
}

export const assignProfessionalToBranch = async ({
  branchId,
  professionalId,
  payload
}: IAssignProfessionalToBranchArgs): Promise<IBranchAssignment> => {
  const response = await apiClient.put<IBranchAssignment>(
    `/branches/${branchId}/professionals/${professionalId}`,
    payload
  )
  return response.data
}

interface IUseAssignProfessionalToBranchOptions {
  config?: MutationConfig<typeof assignProfessionalToBranch>
}

export const useAssignProfessionalToBranch = ({
  config
}: IUseAssignProfessionalToBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: assignProfessionalToBranch,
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
