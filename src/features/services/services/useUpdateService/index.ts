import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IService, TUpdateServicePayload } from '../../types'

interface IUpdateServiceArgs {
  id: string
  payload: TUpdateServicePayload
}

export const updateService = async ({
  id,
  payload
}: IUpdateServiceArgs): Promise<IService> => {
  const response = await apiClient.patch<IService>(`/services/${id}`, payload)
  return response.data
}

interface IUseUpdateServiceOptions {
  config?: MutationConfig<typeof updateService>
}

export const useUpdateService = ({
  config
}: IUseUpdateServiceOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateService,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['services'] })
      config?.onSuccess?.(...args)
    }
  })
}
