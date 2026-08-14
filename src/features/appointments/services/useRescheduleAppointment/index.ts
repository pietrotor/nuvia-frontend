import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type {
  IAppointmentChange,
  IRescheduleAppointmentPayload
} from '../../types'

export const rescheduleAppointment = async ({
  id,
  ...body
}: IRescheduleAppointmentPayload): Promise<IAppointmentChange> => {
  const response = await apiClient.patch<IAppointmentChange>(
    `/appointments/${id}/reschedule`,
    body
  )
  return response.data
}

interface IUseRescheduleAppointmentOptions {
  config?: MutationConfig<typeof rescheduleAppointment>
}

/**
 * The API re-checks the slot before accepting the move, so a hour that looked free a
 * minute ago can still be rejected. Callers must handle that instead of assuming success.
 */
export const useRescheduleAppointment = ({
  config
}: IUseRescheduleAppointmentOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: rescheduleAppointment,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    },
    onError: (...args) => {
      // The grid may be showing an optimistic move the server refused.
      invalidateAgenda()
      config?.onError?.(...args)
    }
  })
}
