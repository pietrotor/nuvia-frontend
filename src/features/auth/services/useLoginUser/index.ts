import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { ILoginRequest, ILoginResponse } from '../../types'

export const loginUser = async (
  data: ILoginRequest
): Promise<ILoginResponse> => {
  const response = await apiClient.post<ILoginResponse>('/auth/login', data)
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
