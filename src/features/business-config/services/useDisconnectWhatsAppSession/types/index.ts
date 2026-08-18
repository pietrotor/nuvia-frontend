import type { MutationConfig } from '@/lib/react-query'

import type { disconnectWhatsAppSession } from '..'

export interface IUseDisconnectWhatsAppSessionOptions {
  config?: MutationConfig<typeof disconnectWhatsAppSession>
}
