import type { QueryConfig } from '@/lib/react-query'

import type { getWhatsAppStatus } from '..'

export interface IUseWhatsAppStatusOptions {
  config?: QueryConfig<typeof getWhatsAppStatus>
}
