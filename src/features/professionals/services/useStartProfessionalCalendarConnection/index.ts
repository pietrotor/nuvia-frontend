import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IStartCalendarConnectionResponse } from '../../types'

export const startProfessionalCalendarConnection = async (
  id: string
): Promise<IStartCalendarConnectionResponse> => {
  const response = await apiClient.post<IStartCalendarConnectionResponse>(
    `/professionals/${id}/calendar-connection`
  )
  return response.data
}

interface IUseStartProfessionalCalendarConnectionOptions {
  config?: MutationConfig<typeof startProfessionalCalendarConnection>
}

export const useStartProfessionalCalendarConnection = ({
  config
}: IUseStartProfessionalCalendarConnectionOptions = {}) => {
  return useMutation({
    mutationFn: startProfessionalCalendarConnection,
    ...config
  })
}
