import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { ITenantUser } from '../../types'

interface IUpdateUserContactPayload {
  phone?: string | null
}

export const updateUserContact = async (
  id: string,
  payload: IUpdateUserContactPayload
): Promise<ITenantUser> => {
  const response = await apiClient.patch<ITenantUser>(
    `/users/${id}/contact`,
    payload
  )
  return response.data
}

export const useUpdateUserContact = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload
    }: {
      id: string
      payload: IUpdateUserContactPayload
    }) => updateUserContact(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}
