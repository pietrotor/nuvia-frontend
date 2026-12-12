import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IChangeOwnPasswordPayload } from '../../types'

export const changeOwnPassword = async (
  payload: IChangeOwnPasswordPayload
): Promise<void> => {
  await apiClient.post('/auth/me/password', payload)
}

export const useChangeOwnPassword = () => {
  return useMutation({ mutationFn: changeOwnPassword })
}
