import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IBranchProfessionalServiceWindow } from '../../types'

export const getProfessionalServiceWindows = async (
  branchId: string,
  professionalId: string
): Promise<IBranchProfessionalServiceWindow[]> => {
  const response = await apiClient.get<IBranchProfessionalServiceWindow[]>(
    `/branches/${branchId}/professionals/${professionalId}/service-windows`
  )
  return response.data
}

interface IUseProfessionalServiceWindowsOptions {
  branchId: string | null
  professionalId: string | null
  config?: QueryConfig<typeof getProfessionalServiceWindows>
}

export const useProfessionalServiceWindows = ({
  branchId,
  professionalId,
  config
}: IUseProfessionalServiceWindowsOptions) => {
  return useQuery({
    queryKey: [
      'branches',
      branchId,
      'professionals',
      professionalId,
      'service-windows'
    ],
    queryFn: () =>
      getProfessionalServiceWindows(
        branchId as string,
        professionalId as string
      ),
    enabled: Boolean(branchId && professionalId),
    ...config
  })
}
