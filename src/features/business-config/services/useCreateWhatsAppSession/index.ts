import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IWhatsAppSessionQr } from '../../types'
import { WHATSAPP_SESSION_STATUS_KEY } from '../useWhatsAppStatus'
import type { IUseCreateWhatsAppSessionOptions } from './types'

export const createWhatsAppSession = async (): Promise<IWhatsAppSessionQr> => {
  const response = await apiClient.post<IWhatsAppSessionQr>(
    '/whatsapp-session'
  )
  return response.data
}

export const useCreateWhatsAppSession = ({
  config
}: IUseCreateWhatsAppSessionOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createWhatsAppSession,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: WHATSAPP_SESSION_STATUS_KEY
      })
      config?.onSuccess?.(...args)
    }
  })
}
