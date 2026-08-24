import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import type { QueryConfig } from '@/lib/react-query'

import { DEPOSIT_QRS_QUERY_KEY } from '../../constants'
import type { IDepositQr, IDepositQrsParams } from '../../types'

export const getDepositQrs = async (
  params?: IDepositQrsParams
): Promise<IDepositQr[]> => {
  const response = await apiClient.get<IDepositQr[]>('/deposit-qrs', { params })
  return response.data
}

interface IUseDepositQrsOptions {
  params?: IDepositQrsParams
  config?: QueryConfig<typeof getDepositQrs>
}

export const useDepositQrs = ({
  params,
  config
}: IUseDepositQrsOptions = {}) => {
  return useQuery({
    queryKey: [DEPOSIT_QRS_QUERY_KEY, params],
    queryFn: () => getDepositQrs(params),
    ...config
  })
}
