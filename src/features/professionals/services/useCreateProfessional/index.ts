import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ICreateProfessionalPayload, IProfessional } from '../../types'

export const createProfessional = async (
  payload: ICreateProfessionalPayload
): Promise<IProfessional> => {
  const response = await apiClient.post<IProfessional>('/professionals', payload)
  return response.data
}

interface IUseCreateProfessionalOptions {
  config?: MutationConfig<typeof createProfessional>
}

export const useCreateProfessional = ({
  config
}: IUseCreateProfessionalOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProfessional,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({ queryKey: ['professionals'] })
      void queryClient.invalidateQueries({ queryKey: ['branches'] })
      config?.onSuccess?.(...args)
    }
  })
}
