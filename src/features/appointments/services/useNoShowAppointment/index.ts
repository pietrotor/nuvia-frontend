import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import { useInvalidateAgenda } from '../../hooks/useInvalidateAgenda'
import type { IAppointmentSummary } from '../../types'

export const noShowAppointment = async (
  id: string
): Promise<IAppointmentSummary> => {
  const response = await apiClient.post<IAppointmentSummary>(
    `/appointments/${id}/no-show`
  )
  return response.data
}

interface IUseNoShowAppointmentOptions {
  config?: MutationConfig<typeof noShowAppointment>
}

export const useNoShowAppointment = ({
  config
}: IUseNoShowAppointmentOptions = {}) => {
  const invalidateAgenda = useInvalidateAgenda()

  return useMutation({
    mutationFn: noShowAppointment,
    ...config,
    onSuccess: (...args) => {
      invalidateAgenda()
      config?.onSuccess?.(...args)
    }
  })
}
