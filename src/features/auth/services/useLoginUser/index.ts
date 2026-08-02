import { useMutation } from '@tanstack/react-query'

import { edunoClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ILoginRequest, ILoginResponse } from '../../types'

export const loginUser = async (
  data: ILoginRequest
): Promise<ILoginResponse> => {
  const response = await edunoClient.post<ILoginResponse>(
    '/api/v1/users/login',
    data
  )
  return response.data
}

interface IUseLoginUserOptions {
  config?: MutationConfig<typeof loginUser>
}

export const useLoginUser = ({ config }: IUseLoginUserOptions = {}) => {
  return useMutation({
    mutationFn: loginUser,
    ...config
  })
}
