import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'

import type { IClient } from '../../types'

export const getClient = async (id: string): Promise<IClient> => {
  const response = await apiClient.get<IClient>(`/clients/${id}`)
  return response.data
}

interface IUseClientOptions {
  id?: string | null
  enabled?: boolean
  config?: QueryConfig<typeof getClient>
}

export const useClient = ({
  id,
  enabled = true,
  config
}: IUseClientOptions) => {
  return useQuery({
    queryKey: ['client', id],
    queryFn: () => getClient(id!),
    enabled: enabled && Boolean(id),
    ...config
  })
}
