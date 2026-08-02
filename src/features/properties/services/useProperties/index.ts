import { useQuery } from '@tanstack/react-query'

import { edunoClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IProperty } from '../../types'
import { IPropertiesQueryParams } from './types'
import { PaginatedResponse } from '@/types'

export const getProperties = async (
  params?: IPropertiesQueryParams
): Promise<PaginatedResponse<IProperty>> => {
  const response = await edunoClient.get<PaginatedResponse<IProperty>>(
    '/api/v1/properties',
    {
      params: {
        page: params?.page ?? 1,
        limit: params?.limit ?? 10,
        search: params?.search,
        type: params?.type
      }
    }
  )
  return response.data
}

interface IUsePropertiesOptions {
  params?: IPropertiesQueryParams
  config?: QueryConfig<typeof getProperties>
}

export const useProperties = ({
  params,
  config
}: IUsePropertiesOptions = {}) => {
  return useQuery({
    queryKey: ['properties', params],
    queryFn: () => getProperties(params),
    ...config
  })
}
