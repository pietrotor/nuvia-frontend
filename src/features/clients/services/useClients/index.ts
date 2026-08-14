import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'
import type { PaginatedResponse } from '@/types'

import type { IClient, IClientsParams } from '../../types'

export const getClients = async (
  params: IClientsParams
): Promise<PaginatedResponse<IClient>> => {
  const response = await apiClient.get<PaginatedResponse<IClient>>('/clients', {
    params: {
      limit: params.limit,
      offset: params.offset,
      ...(params.search ? { search: params.search } : {})
    }
  })
  return response.data
}

interface IUseClientsOptions {
  params: IClientsParams
  config?: QueryConfig<typeof getClients>
}

export const useClients = ({ params, config }: IUseClientsOptions) => {
  return useQuery({
    queryKey: ['clients', params],
    queryFn: () => getClients(params),
    placeholderData: keepPreviousData,
    ...config
  })
}
