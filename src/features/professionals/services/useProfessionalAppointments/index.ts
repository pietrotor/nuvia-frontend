import { useQuery } from '@tanstack/react-query'

import type { IAppointment } from '@/features/appointments'
import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

interface IProfessionalAppointmentsParams {
  onlyUpcoming?: boolean
}

export const getProfessionalAppointments = async (
  id: string,
  params: IProfessionalAppointmentsParams = {}
): Promise<IAppointment[]> => {
  const search = new URLSearchParams()
  if (params.onlyUpcoming) search.set('onlyUpcoming', 'true')

  const suffix = search.size > 0 ? `?${search.toString()}` : ''
  const response = await apiClient.get<IAppointment[]>(
    `/professionals/${id}/appointments${suffix}`
  )
  return response.data
}

interface IUseProfessionalAppointmentsOptions {
  id?: string | null
  onlyUpcoming?: boolean
  enabled?: boolean
  config?: QueryConfig<typeof getProfessionalAppointments>
}

export const useProfessionalAppointments = ({
  id,
  onlyUpcoming,
  enabled = true,
  config
}: IUseProfessionalAppointmentsOptions) => {
  return useQuery({
    queryKey: [
      'professional-appointments',
      id,
      { onlyUpcoming: Boolean(onlyUpcoming) }
    ],
    queryFn: () => getProfessionalAppointments(id!, { onlyUpcoming }),
    enabled: enabled && Boolean(id),
    ...config
  })
}
