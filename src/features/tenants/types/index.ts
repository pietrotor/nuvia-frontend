import {
  BusinessCategoryEnum,
  type ICategoryLexicon
} from '@/features/business-config/types'

export enum TenantStatusEnum {
  TRIAL = 'trial',
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  CANCELLED = 'cancelled'
}

export type { ICategoryLexicon }

export interface ITenant {
  id: string
  name: string
  status: TenantStatusEnum
  timezone: string
  countryCode: string
  businessCategory?: BusinessCategoryEnum
  lexicon?: ICategoryLexicon
}
