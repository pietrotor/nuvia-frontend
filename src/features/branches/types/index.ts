import type { IProfessional } from '@/features/professionals'
import type { TWeeklyHours } from '@/types/schedule.types'

export type { IDayHours, TWeekday, TWeeklyHours } from '@/types/schedule.types'

export interface IBranch {
  id: string
  name: string
  slug: string
  address: string | null
  mapsUrl: string | null
  phone: string | null
  weeklyHours: TWeeklyHours
  // Null inherits the timezone of the tenant.
  timezone: string | null
  isPrimary: boolean
  isActive: boolean
}

// What GET /branches/:id/professionals answers: the link, with no name attached.
export interface IBranchAssignment {
  branchId: string
  professionalId: string
  weeklyHours: TWeeklyHours
  isActive: boolean
}

export interface IBranchProfessional extends IProfessional {
  weeklyHours: TWeeklyHours
}

export interface IBranchesParams {
  activeOnly?: boolean
}

export interface IBranchServiceOffer {
  branchId: string
  serviceId: string
  priceOverride: string | null
  depositAmountOverride: string | null
  depositQrId: string | null
  isActive: boolean
}

export interface ICreateBranchPayload {
  name: string
  slug?: string
  address?: string | null
  mapsUrl?: string | null
  phone?: string | null
  weeklyHours: TWeeklyHours
  timezone?: string | null
  isPrimary?: boolean
}

export type TUpdateBranchPayload = Partial<ICreateBranchPayload> & {
  isActive?: boolean
}

export interface IBranchFormValues {
  name: string
  slug: string
  address: string
  mapsUrl: string
  phone: string | null
  weeklyHours: TWeeklyHours
  timezone: string
  isPrimary: boolean
}

export interface IBranchDataFormValues {
  name: string
  slug: string
  address: string
  mapsUrl: string
  phone: string | null
  timezone: string
  isPrimary: boolean
}

export interface IBranchHoursFormValues {
  weeklyHours: TWeeklyHours
}

export interface IAssignProfessionalFormValues {
  professionalId: string
  weeklyHours: TWeeklyHours
}

export interface IOfferServiceFormValues {
  serviceId: string
  priceOverride: string
}

export interface IOfferServiceAtBranchPayload {
  priceOverride?: string | null
  depositAmountOverride?: string | null
  depositQrId?: string | null
  isActive?: boolean
}

export interface IBranchProfessionalServiceWindow {
  branchId: string
  professionalId: string
  serviceId: string
  weeklyHours: TWeeklyHours
  isActive: boolean
}

export interface IUpsertServiceWindowPayload {
  weeklyHours: TWeeklyHours
  isActive?: boolean
}

export type TNotificationContactStatus =
  | 'pending'
  | 'active'
  | 'paused'
  | 'deactivated'

export type TNotificationDeliveryStatus =
  | 'pending'
  | 'deferred'
  | 'dispatching'
  | 'accepted'
  | 'delivered'
  | 'failed'
  | 'unknown'
  | 'suppressed'

export interface INotificationDeliverySummary {
  status: TNotificationDeliveryStatus
  lastErrorCode: string | null
  acceptedAt: string | null
  deliveredAt: string | null
  failedAt: string | null
}

export interface INotificationSubscription {
  subscriptionId: string
  contactId: string
  displayName: string
  maskedPhone: string
  contactStatus: TNotificationContactStatus
  professionalId: string | null
  branchId: string | null
  enabledAt: string
  activationCode: string | null
  latestDelivery: INotificationDeliverySummary | null
}

export interface INotificationSettings {
  subscriptions: INotificationSubscription[]
  outboundBreakerOpen: boolean
  internalBudgetDegraded: boolean
}

export interface IUpsertNotificationPayload {
  displayName: string
  phoneE164: string | null
}

