import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type { IAppointmentSummary } from '../../types'

export const verifyDeposit = async (
  appointmentId: string
): Promise<IAppointmentSummary> => {
  const response = await apiClient.post<IAppointmentSummary>(
    `/appointments/${appointmentId}/verify-deposit`
  )
  return response.data
}

interface IUseVerifyDepositOptions {
  config?: MutationConfig<typeof verifyDeposit>
}

export const useVerifyDeposit = ({
  config
}: IUseVerifyDepositOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: verifyDeposit,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
