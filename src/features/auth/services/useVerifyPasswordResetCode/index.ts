import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export interface IVerifyPasswordResetCodePayload {
  email: string
  code: string
}

export interface IVerifyPasswordResetCodeResponse {
  resetToken: string
  expiresAt: string
}

export const verifyPasswordResetCode = async (
  data: IVerifyPasswordResetCodePayload
): Promise<IVerifyPasswordResetCodeResponse> => {
  const response = await apiClient.post<IVerifyPasswordResetCodeResponse>(
    '/auth/password-reset/verify',
    data
  )
  return response.data
}

interface IUseVerifyPasswordResetCodeOptions {
  config?: MutationConfig<typeof verifyPasswordResetCode>
}

export const useVerifyPasswordResetCode = ({
  config
}: IUseVerifyPasswordResetCodeOptions = {}) => {
  return useMutation({
    mutationFn: verifyPasswordResetCode,
    ...config
  })
}
