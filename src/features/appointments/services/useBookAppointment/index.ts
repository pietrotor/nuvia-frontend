import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type { IAppointmentSummary, IBookAppointmentPayload } from '../../types'

export const bookAppointment = async (
  payload: IBookAppointmentPayload
): Promise<IAppointmentSummary> => {
  const response = await apiClient.post<IAppointmentSummary>(
    '/appointments',
    payload
  )
  return response.data
}

interface IUseBookAppointmentOptions {
  config?: MutationConfig<typeof bookAppointment>
}

/**
 * Books from the panel through the same endpoint the agent uses on WhatsApp, which re-checks
 * the slot: a hour that was free when the list was drawn can still be taken by then.
 *
 * A service that requires a deposit comes back as `pending_deposit`, never confirmed.
 */
export const useBookAppointment = ({
  config
}: IUseBookAppointmentOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: bookAppointment,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
