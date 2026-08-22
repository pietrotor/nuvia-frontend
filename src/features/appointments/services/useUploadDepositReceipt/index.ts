import { useMutation, useQueryClient } from '@tanstack/react-query'

import { forgetAuthenticatedImage } from '@/hooks/useAuthenticatedImage'
import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type { IAppointmentSummary } from '../../types'

interface IUploadDepositReceiptInput {
  appointmentId: string
  file: File
  previousImageUrl?: string | null
}

export const uploadDepositReceipt = async ({
  appointmentId,
  file
}: IUploadDepositReceiptInput): Promise<IAppointmentSummary> => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await apiClient.post<IAppointmentSummary>(
    `/appointments/${appointmentId}/deposit-receipt`,
    formData
  )
  return response.data
}

interface IUseUploadDepositReceiptOptions {
  config?: MutationConfig<typeof uploadDepositReceipt>
}

export const useUploadDepositReceipt = ({
  config
}: IUseUploadDepositReceiptOptions = {}) => {
  const queryClient = useQueryClient()
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: uploadDepositReceipt,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      void queryClient
        .invalidateQueries({
          queryKey: ['appointment', args[1].appointmentId]
        })
        .then(() =>
          forgetAuthenticatedImage(queryClient, args[1].previousImageUrl)
        )
      config?.onSuccess?.(...args)
    }
  })
}
