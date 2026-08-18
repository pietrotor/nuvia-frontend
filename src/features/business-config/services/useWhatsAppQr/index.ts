import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IWhatsAppSessionQr } from '../../types'
import type { IUseWhatsAppQrOptions } from './types'

export const getWhatsAppQr = async (): Promise<IWhatsAppSessionQr> => {
  const response = await apiClient.get<IWhatsAppSessionQr>(
    '/whatsapp-session/qr'
  )
  return response.data
}

/**
 * Refresh QR on demand. Kept as a mutation so opening the section never auto-hits
 * /instance/connect — only an explicit call from pairing does.
 */
export const useWhatsAppQr = ({ config }: IUseWhatsAppQrOptions = {}) => {
  return useMutation({
    mutationFn: getWhatsAppQr,
    ...config
  })
}
