import type { MutationConfig } from '@/lib/react-query'

import type { getWhatsAppQr } from '..'

export interface IUseWhatsAppQrOptions {
  config?: MutationConfig<typeof getWhatsAppQr>
}
