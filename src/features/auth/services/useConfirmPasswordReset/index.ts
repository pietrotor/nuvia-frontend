import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

export interface IConfirmPasswordResetPayload {
  resetToken: string
  newPassword: string
}

export const confirmPasswordReset = async (
  data: IConfirmPasswordResetPayload
): Promise<void> => {
  await apiClient.post('/auth/password-reset/confirm', data)
}

interface IUseConfirmPasswordResetOptions {
  config?: MutationConfig<typeof confirmPasswordReset>
}

export const useConfirmPasswordReset = ({
  config
}: IUseConfirmPasswordResetOptions = {}) => {
  return useMutation({
    mutationFn: confirmPasswordReset,
    ...config
  })
}
