import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { QueryConfig } from '@/lib/react-query'
import type { PaginatedResponse } from '@/types'

import type { IClient } from '../../types'

export const searchClients = async (
  search: string
): Promise<PaginatedResponse<IClient>> => {
  const response = await apiClient.get<PaginatedResponse<IClient>>('/clients', {
    // An empty term is left out so the API answers the first page of the book.
    params: search ? { search } : undefined
  })
  return response.data
}

interface IUseSearchClientsOptions {
  /** Already debounced by the caller: this hook fires on every change it receives. */
  search: string
  enabled?: boolean
  config?: QueryConfig<typeof searchClients>
}

/**
 * Searches the client book by name or phone. The match runs in the database and the result
 * is capped there, so a centre with thousands of clients answers just as fast.
 */
export const useSearchClients = ({
  search,
  enabled = true,
  config
}: IUseSearchClientsOptions) => {
  return useQuery({
    queryKey: ['clients', { search }],
    queryFn: () => searchClients(search),
    enabled,
    ...config
  })
}
