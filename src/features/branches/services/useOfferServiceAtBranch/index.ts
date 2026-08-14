import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBranchServiceOffer, IOfferServiceAtBranchPayload } from '../../types'

interface IOfferServiceAtBranchArgs {
  branchId: string
  serviceId: string
  payload: IOfferServiceAtBranchPayload
}

export const offerServiceAtBranch = async ({
  branchId,
  serviceId,
  payload
}: IOfferServiceAtBranchArgs): Promise<IBranchServiceOffer> => {
  const response = await apiClient.put<IBranchServiceOffer>(
    `/branches/${branchId}/services/${serviceId}`,
    payload
  )
  return response.data
}

interface IUseOfferServiceAtBranchOptions {
  config?: MutationConfig<typeof offerServiceAtBranch>
}

export const useOfferServiceAtBranch = ({
  config
}: IUseOfferServiceAtBranchOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: offerServiceAtBranch,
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
