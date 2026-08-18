import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import { WHATSAPP_SESSION_STATUS_KEY } from '../useWhatsAppStatus'
import type { IUseDisconnectWhatsAppSessionOptions } from './types'

export const disconnectWhatsAppSession = async (): Promise<void> => {
  await apiClient.delete('/whatsapp-session')
}

export const useDisconnectWhatsAppSession = ({
  config
}: IUseDisconnectWhatsAppSessionOptions = {}) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: disconnectWhatsAppSession,
    ...config,
    onSuccess: (...args) => {
      void queryClient.invalidateQueries({
        queryKey: WHATSAPP_SESSION_STATUS_KEY
      })
      void queryClient.invalidateQueries({ queryKey: ['business-config'] })
      config?.onSuccess?.(...args)
    }
  })
}
