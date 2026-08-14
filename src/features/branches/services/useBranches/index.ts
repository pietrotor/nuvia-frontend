import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBranch, IBranchesParams } from '../../types'

export const getBranches = async (
  params?: IBranchesParams
): Promise<IBranch[]> => {
  const response = await apiClient.get<IBranch[]>('/branches', { params })
  return response.data
}

interface IUseBranchesOptions {
  params?: IBranchesParams
  config?: QueryConfig<typeof getBranches>
}

export const useBranches = ({ params, config }: IUseBranchesOptions = {}) => {
  return useQuery({
    queryKey: ['branches', params],
    queryFn: () => getBranches(params),
    ...config
  })
}
