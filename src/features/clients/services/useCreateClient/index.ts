import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IClient, ICreateClientPayload } from '../../types'

export const createClient = async (
  payload: ICreateClientPayload
): Promise<IClient> => {
  const response = await apiClient.post<IClient>('/clients', payload)
  return response.data
}

interface IUseCreateClientOptions {
  config?: MutationConfig<typeof createClient>
}

/**
 * Registers a walk-in who never wrote on WhatsApp. A phone already in the book comes back
 * as the existing client instead of failing, so the same person is never stored twice.
 */
export const useCreateClient = ({
  config
}: IUseCreateClientOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createClient,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['clients'] })
      config?.onSuccess?.(...args)
    }
  })
}
