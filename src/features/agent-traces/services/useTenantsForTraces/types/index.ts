import type { QueryConfig } from '@/lib/react-query'

import type { getTenantsForTraces } from '..'

export interface IUseTenantsForTracesOptions {
  config?: QueryConfig<typeof getTenantsForTraces>
}
