import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBranchAssignment } from '../../types'

export const getBranchAssignments = async (
  branchId: string
): Promise<IBranchAssignment[]> => {
  const response = await apiClient.get<IBranchAssignment[]>(
    `/branches/${branchId}/professionals`
  )
  return response.data
}

interface IUseBranchAssignmentsOptions {
  /** Null while the branch is still being resolved, which keeps the query idle. */
  branchId: string | null
  config?: QueryConfig<typeof getBranchAssignments>
}

export const useBranchAssignments = ({
  branchId,
  config
}: IUseBranchAssignmentsOptions) => {
  return useQuery({
    queryKey: ['branches', branchId, 'professionals'],
    queryFn: () => getBranchAssignments(branchId as string),
    enabled: Boolean(branchId),
    ...config
  })
}
