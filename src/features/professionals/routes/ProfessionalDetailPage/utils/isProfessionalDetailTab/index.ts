import { PROFESSIONAL_DETAIL_TABS } from '../../constants'
import type { TProfessionalDetailTab } from '../../types'

export const isProfessionalDetailTab = (
  value: string | null
): value is TProfessionalDetailTab =>
  PROFESSIONAL_DETAIL_TABS.some(tab => tab === value)
