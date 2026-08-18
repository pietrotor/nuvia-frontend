import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type {
  IBranchProfessionalServiceWindow,
  IUpsertServiceWindowPayload
} from '../../types'

interface IUpsertProfessionalServiceWindowArgs {
  branchId: string
  professionalId: string
  serviceId: string
  payload: IUpsertServiceWindowPayload
}

export const upsertProfessionalServiceWindow = async ({
  branchId,
  professionalId,
  serviceId,
  payload
}: IUpsertProfessionalServiceWindowArgs): Promise<IBranchProfessionalServiceWindow> => {
  const response = await apiClient.put<IBranchProfessionalServiceWindow>(
    `/branches/${branchId}/professionals/${professionalId}/service-windows/${serviceId}`,
    payload
  )
  return response.data
}

interface IUseUpsertProfessionalServiceWindowOptions {
  config?: MutationConfig<typeof upsertProfessionalServiceWindow>
}

export const useUpsertProfessionalServiceWindow = ({
  config
}: IUseUpsertProfessionalServiceWindowOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: upsertProfessionalServiceWindow,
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
