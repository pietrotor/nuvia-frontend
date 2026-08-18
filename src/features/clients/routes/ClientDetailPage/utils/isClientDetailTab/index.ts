import { CLIENT_DETAIL_TABS } from '../../constants'
import type { TClientDetailTab } from '../../types'

export const isClientDetailTab = (
  value: string | null
): value is TClientDetailTab =>
  CLIENT_DETAIL_TABS.some(tab => tab === value)
