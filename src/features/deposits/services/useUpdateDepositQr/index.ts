import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import type { MutationConfig } from '@/lib/react-query'

import { DEPOSIT_QRS_QUERY_KEY } from '../../constants'
import type { IDepositQr, IUpdateDepositQrInput } from '../../types'

export const updateDepositQr = async ({
  id,
  payload
}: IUpdateDepositQrInput): Promise<IDepositQr> => {
  const response = await apiClient.patch<IDepositQr>(
    `/deposit-qrs/${id}`,
    payload
  )
  return response.data
}

interface IUseUpdateDepositQrOptions {
  config?: MutationConfig<typeof updateDepositQr>
}

export const useUpdateDepositQr = ({
  config
}: IUseUpdateDepositQrOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateDepositQr,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({
        queryKey: [DEPOSIT_QRS_QUERY_KEY]
      })
      void queryClient.invalidateQueries({ queryKey: ['services'] })
      void queryClient.invalidateQueries({
        queryKey: ['branches', variables.branchId, 'services']
      })
      config?.onSuccess?.(...args)
    }
  })
}
