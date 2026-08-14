export enum TenantStatusEnum {
  TRIAL = 'trial',
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  CANCELLED = 'cancelled'
}

export interface ITenant {
  id: string
  name: string
  status: TenantStatusEnum
  // IANA zone the business operates in. Every hour shown to the user lives in it.
  timezone: string
}
