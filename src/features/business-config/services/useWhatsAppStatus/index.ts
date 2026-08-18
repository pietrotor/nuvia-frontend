import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/axios'

import type { IWhatsAppSessionStatus } from '../../types'
import { WHATSAPP_SESSION_STATUS_KEY } from './constants'
import type { IUseWhatsAppStatusOptions } from './types'

export { WHATSAPP_SESSION_STATUS_KEY } from './constants'

export const getWhatsAppStatus = async (): Promise<IWhatsAppSessionStatus> => {
  const response = await apiClient.get<IWhatsAppSessionStatus>(
    '/whatsapp-session/status'
  )
  return response.data
}

export const useWhatsAppStatus = ({
  config
}: IUseWhatsAppStatusOptions = {}) => {
  return useQuery({
    queryKey: WHATSAPP_SESSION_STATUS_KEY,
    queryFn: getWhatsAppStatus,
    ...config
  })
}
