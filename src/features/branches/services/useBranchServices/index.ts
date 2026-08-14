import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBranchServiceOffer } from '../../types'

export const getBranchServices = async (
  branchId: string
): Promise<IBranchServiceOffer[]> => {
  const response = await apiClient.get<IBranchServiceOffer[]>(
    `/branches/${branchId}/services`
  )
  return response.data
}

interface IUseBranchServicesOptions {
  branchId: string | null
  config?: QueryConfig<typeof getBranchServices>
}

export const useBranchServices = ({
  branchId,
  config
}: IUseBranchServicesOptions) => {
  return useQuery({
    queryKey: ['branches', branchId, 'services'],
    queryFn: () => getBranchServices(branchId as string),
    enabled: Boolean(branchId),
    ...config
  })
}
