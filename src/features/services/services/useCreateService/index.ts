import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ICreateServicePayload, IService } from '../../types'

export const createService = async (
  payload: ICreateServicePayload
): Promise<IService> => {
  const response = await apiClient.post<IService>('/services', payload)
  return response.data
}

interface IUseCreateServiceOptions {
  config?: MutationConfig<typeof createService>
}

export const useCreateService = ({
  config
}: IUseCreateServiceOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createService,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['services'] })
      config?.onSuccess?.(...args)
    }
  })
}
