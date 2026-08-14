import { apiClient } from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'

import { QueryConfig } from '@/lib/react-query'

import type { IAppointment, IAppointmentsParams } from '../../types'

const appendAll = (
  search: URLSearchParams,
  key: string,
  values?: string[]
) => {
  for (const value of values ?? []) search.append(key, value)
}

export const getAppointments = async (
  params: IAppointmentsParams
): Promise<IAppointment[]> => {
  const search = new URLSearchParams()
  if (params.from) search.set('from', params.from)
  if (params.to) search.set('to', params.to)
  if (params.branchId) search.set('branchId', params.branchId)
  appendAll(search, 'professionalIds', params.professionalIds)
  appendAll(search, 'serviceIds', params.serviceIds)
  appendAll(search, 'statuses', params.statuses)

  const response = await apiClient.get<IAppointment[]>('/appointments', {
    params: search
  })
  return response.data
}

interface IUseAppointmentsOptions {
  params: IAppointmentsParams
  config?: QueryConfig<typeof getAppointments>
}

export const useAppointments = ({
  params,
  config
}: IUseAppointmentsOptions) => {
  return useQuery({
    queryKey: [
      'appointments',
      params.from,
      params.to,
      params.branchId,
      ...(params.professionalIds ?? []).slice().sort(),
      ...(params.serviceIds ?? []).slice().sort(),
      ...(params.statuses ?? []).slice().sort()
    ],
    queryFn: () => getAppointments(params),
    ...config
  })
}
