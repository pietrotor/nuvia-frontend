import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export interface IRequestPasswordResetPayload {
  email: string
}

export const requestPasswordReset = async (
  data: IRequestPasswordResetPayload
): Promise<void> => {
  await apiClient.post('/auth/password-reset/request', data)
}

interface IUseRequestPasswordResetOptions {
  config?: MutationConfig<typeof requestPasswordReset>
}

export const useRequestPasswordReset = ({
  config
}: IUseRequestPasswordResetOptions = {}) => {
  return useMutation({
    mutationFn: requestPasswordReset,
    ...config
  })
}
