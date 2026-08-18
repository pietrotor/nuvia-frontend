import type { MutationConfig } from '@/lib/react-query'

import type { createWhatsAppSession } from '..'

export interface IUseCreateWhatsAppSessionOptions {
  config?: MutationConfig<typeof createWhatsAppSession>
}
