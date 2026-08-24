import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import type { MutationConfig } from '@/lib/react-query'

import { DEPOSIT_QRS_QUERY_KEY } from '../../constants'
import type { IDepositQr, IUploadDepositQrInput } from '../../types'

export const uploadDepositQr = async ({
  branchId,
  label,
  file
}: IUploadDepositQrInput): Promise<IDepositQr> => {
  const body = new FormData()
  body.append('branchId', branchId)
  body.append('label', label)
  body.append('file', file)

  const response = await apiClient.post<IDepositQr>('/deposit-qrs', body)
  return response.data
}

interface IUseUploadDepositQrOptions {
  config?: MutationConfig<typeof uploadDepositQr>
}

export const useUploadDepositQr = ({
  config
}: IUseUploadDepositQrOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: uploadDepositQr,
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
