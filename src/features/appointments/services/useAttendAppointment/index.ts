import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type { IAppointmentSummary } from '../../types'

export const attendAppointment = async (
  id: string
): Promise<IAppointmentSummary> => {
  const response = await apiClient.post<IAppointmentSummary>(
    `/appointments/${id}/attend`
  )
  return response.data
}

interface IUseAttendAppointmentOptions {
  config?: MutationConfig<typeof attendAppointment>
}

/** Marking a session attended is also what discounts it from a package balance. */
export const useAttendAppointment = ({
  config
}: IUseAttendAppointmentOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: attendAppointment,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
