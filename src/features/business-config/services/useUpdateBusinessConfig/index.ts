import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IBusinessConfig, IUpdateBusinessConfigPayload } from '../../types'

export const updateBusinessConfig = async (
  payload: IUpdateBusinessConfigPayload
): Promise<IBusinessConfig> => {
  const response = await apiClient.patch<IBusinessConfig>(
    '/business-config',
    payload
  )
  return response.data
}

interface IUseUpdateBusinessConfigOptions {
  config?: MutationConfig<typeof updateBusinessConfig>
}

export const useUpdateBusinessConfig = ({
  config
}: IUseUpdateBusinessConfigOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateBusinessConfig,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['business-config'] })
      config?.onSuccess?.(...args)
    }
  })
}
