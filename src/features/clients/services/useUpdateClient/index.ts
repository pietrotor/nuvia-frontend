import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IClient, TUpdateClientPayload } from '../../types'

interface IUpdateClientArgs {
  id: string
  payload: TUpdateClientPayload
}

export const updateClient = async ({
  id,
  payload
}: IUpdateClientArgs): Promise<IClient> => {
  const response = await apiClient.patch<IClient>(`/clients/${id}`, payload)
  return response.data
}

interface IUseUpdateClientOptions {
  config?: MutationConfig<typeof updateClient>
}

export const useUpdateClient = ({
  config
}: IUseUpdateClientOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateClient,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({ queryKey: ['clients'] })
      void queryClient.invalidateQueries({ queryKey: ['client', variables.id] })
      config?.onSuccess?.(...args)
    }
  })
}
