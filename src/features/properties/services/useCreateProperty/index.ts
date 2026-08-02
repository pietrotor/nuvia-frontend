import { useMutation, useQueryClient } from '@tanstack/react-query'

import { edunoClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ICreatePropertyRequest, ICreatePropertyResponse } from './types'

export const createProperty = async (
  data: ICreatePropertyRequest
): Promise<ICreatePropertyResponse> => {
  const response = await edunoClient.post<ICreatePropertyResponse>(
    '/api/v1/properties',
    {
      ...data,
      isActive: data.isActive ?? true
    }
  )
  return response.data
}

interface IUseCreatePropertyOptions {
  config?: MutationConfig<typeof createProperty>
}

export const useCreateProperty = ({ config }: IUseCreatePropertyOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProperty,
    onSuccess: () => {
      // Invalida la query de propiedades para refrescar la lista
      queryClient.invalidateQueries({ queryKey: ['properties'] })
    },
    ...config
  })
}
