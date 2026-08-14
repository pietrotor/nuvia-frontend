import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IProfessional, TUpdateProfessionalPayload } from '../../types'

interface IUpdateProfessionalArgs {
  id: string
  payload: TUpdateProfessionalPayload
}

export const updateProfessional = async ({
  id,
  payload
}: IUpdateProfessionalArgs): Promise<IProfessional> => {
  const response = await apiClient.patch<IProfessional>(
    `/professionals/${id}`,
    payload
  )
  return response.data
}

interface IUseUpdateProfessionalOptions {
  config?: MutationConfig<typeof updateProfessional>
}

export const useUpdateProfessional = ({
  config
}: IUseUpdateProfessionalOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateProfessional,
    ...config,
    onSuccess: (...args) => {
      const [, variables] = args
      void queryClient.invalidateQueries({ queryKey: ['professionals'] })
      // The ficha reads its own entry, so without this the header keeps the old name
      // right after saving from the drawer that sits on top of it.
      void queryClient.invalidateQueries({
        queryKey: ['professional', variables.id]
      })
      config?.onSuccess?.(...args)
    }
  })
}
