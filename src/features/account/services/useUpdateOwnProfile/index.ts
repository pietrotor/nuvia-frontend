import { useMutation, useQueryClient } from '@tanstack/react-query'

import { CURRENT_USER_QUERY_KEY } from '@/features/auth/services'
import { useAuthStore } from '@/features/auth/store'
import type { IUser } from '@/features/auth/types'
import { apiClient } from '@/lib/axios'

import type { IUpdateOwnProfilePayload } from '../../types'

export const updateOwnProfile = async (
  payload: IUpdateOwnProfilePayload
): Promise<IUser> => {
  const response = await apiClient.patch<IUser>('/auth/me', payload)
  return response.data
}

export const useUpdateOwnProfile = () => {
  const queryClient = useQueryClient()
  const setUser = useAuthStore(state => state.setUser)

  return useMutation({
    mutationFn: updateOwnProfile,
    onSuccess: user => {
      // The sidebar reads the session user, so the new name shows up without a reload.
      setUser(user)
      queryClient.setQueryData(CURRENT_USER_QUERY_KEY, user)
      void queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}
