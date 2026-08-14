import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'
import { MutationConfig } from '@/lib/react-query'

import type { IProfessional } from '../../types'

export const uploadProfessionalAvatar = async ({
  id,
  file
}: {
  id: string
  file: File
}): Promise<IProfessional> => {
  const body = new FormData()
  body.append('file', file)
  const response = await apiClient.post<IProfessional>(
    `/professionals/${id}/avatar`,
    body
  )
  return response.data
}

export const deleteProfessionalAvatar = async (
  id: string
): Promise<IProfessional> => {
  const response = await apiClient.delete<IProfessional>(
    `/professionals/${id}/avatar`
  )
  return response.data
}

export const useUploadProfessionalAvatar = (
  config?: MutationConfig<typeof uploadProfessionalAvatar>
) =>
  useMutation({
    mutationFn: uploadProfessionalAvatar,
    ...config
  })

export const useDeleteProfessionalAvatar = (
  config?: MutationConfig<typeof deleteProfessionalAvatar>
) =>
  useMutation({
    mutationFn: deleteProfessionalAvatar,
    ...config
  })
