import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBranch } from '../../types'

export const getBranch = async (id: string): Promise<IBranch> => {
  const response = await apiClient.get<IBranch>(`/branches/${id}`)
  return response.data
}

interface IUseBranchOptions {
  id: string | null
  config?: QueryConfig<typeof getBranch>
}

export const useBranch = ({ id, config }: IUseBranchOptions) => {
  return useQuery({
    queryKey: ['branches', id],
    queryFn: () => getBranch(id as string),
    enabled: Boolean(id),
    ...config
  })
}
