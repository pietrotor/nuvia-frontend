import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranchProfessionalServiceWindow } from '../../types'

interface IRemoveProfessionalServiceWindowArgs {
  branchId: string
  professionalId: string
  serviceId: string
}

export const removeProfessionalServiceWindow = async ({
  branchId,
  professionalId,
  serviceId
}: IRemoveProfessionalServiceWindowArgs): Promise<IBranchProfessionalServiceWindow> => {
  const response = await apiClient.delete<IBranchProfessionalServiceWindow>(
    `/branches/${branchId}/professionals/${professionalId}/service-windows/${serviceId}`
  )
  return response.data
}

interface IUseRemoveProfessionalServiceWindowOptions {
  config?: MutationConfig<typeof removeProfessionalServiceWindow>
}

export const useRemoveProfessionalServiceWindow = ({
  config
}: IUseRemoveProfessionalServiceWindowOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeProfessionalServiceWindow,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({
        queryKey: [
          'branches',
          variables.branchId,
          'professionals',
          variables.professionalId,
          'service-windows'
        ]
      })
      config?.onSuccess?.(...args)
    }
  })
}
