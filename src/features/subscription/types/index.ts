export type SubscriptionStatus =
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'suspended'
  | 'cancelled'

export interface IMoney {
  amount: string
  currency: string
  symbol: string
}

export interface IUsageMeter {
  key: string
  used: number
  limit: number | null
  remaining: number | null
}

export interface IMySubscription {
  id: string
  status: SubscriptionStatus
  currentPeriodStart: string
  currentPeriodEnd: string
  price: IMoney
  plan: {
    id: string
    code: string
    name: string
  }
  config: Record<string, unknown>
  quotas: IUsageMeter[]
  caps: IUsageMeter[]
  features: Record<string, boolean>
}
