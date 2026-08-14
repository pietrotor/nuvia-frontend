import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type {
  IAppointmentChange,
  ICancelAppointmentPayload
} from '../../types'

export const cancelAppointment = async ({
  id,
  reason
}: ICancelAppointmentPayload): Promise<IAppointmentChange> => {
  const response = await apiClient.post<IAppointmentChange>(
    `/appointments/${id}/cancel`,
    { reason }
  )
  return response.data
}

interface IUseCancelAppointmentOptions {
  config?: MutationConfig<typeof cancelAppointment>
}

/** Cancelling never deletes the appointment: it only changes its status. */
export const useCancelAppointment = ({
  config
}: IUseCancelAppointmentOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: cancelAppointment,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
