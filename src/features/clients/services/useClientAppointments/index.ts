import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'
import type { IAppointment } from '@/features/appointments'

interface IClientAppointmentsParams {
  onlyUpcoming?: boolean
}

export const getClientAppointments = async (
  id: string,
  params: IClientAppointmentsParams = {}
): Promise<IAppointment[]> => {
  const search = new URLSearchParams()
  if (params.onlyUpcoming) search.set('onlyUpcoming', 'true')

  const suffix = search.size > 0 ? `?${search.toString()}` : ''
  const response = await apiClient.get<IAppointment[]>(
    `/clients/${id}/appointments${suffix}`
  )
  return response.data
}

interface IUseClientAppointmentsOptions {
  id?: string | null
  onlyUpcoming?: boolean
  enabled?: boolean
  config?: QueryConfig<typeof getClientAppointments>
}

export const useClientAppointments = ({
  id,
  onlyUpcoming,
  enabled = true,
  config
}: IUseClientAppointmentsOptions) => {
  return useQuery({
    queryKey: ['client-appointments', id, { onlyUpcoming: Boolean(onlyUpcoming) }],
    queryFn: () => getClientAppointments(id!, { onlyUpcoming }),
    enabled: enabled && Boolean(id),
    ...config
  })
}
