import type { TWeeklyHours } from '@/types/schedule.types'

// Working hours are not here on purpose: they belong to the branch the professional was
// assigned to, so they travel with that assignment. See features/branches.
export interface IProfessional {
  id: string
  name: string
  /** One line the agent uses to place the person ("Dermatología"). */
  specialty: string | null
  /** Short presentation the agent may share when asked about the person. */
  bio: string | null
  isActive: boolean
  /** Relative API path to the avatar, or null when none was uploaded. */
  avatarUrl: string | null
}

export interface IProfessionalBranchAssignment {
  branchId: string
  branchName: string
  weeklyHours: TWeeklyHours
  isActive: boolean
}

export interface ITeamRosterProfessional extends IProfessional {
  /** Every known branch relationship, including inactive assignments. */
  branchAssignments: IProfessionalBranchAssignment[]
  /** Assignments represented by the current branch filter. */
  scopeAssignments: IProfessionalBranchAssignment[]
  /** Union used by the compact week strip; tooltip details keep each branch separate. */
  weeklyHours: TWeeklyHours
  /** Whether this professional can currently receive bookings in the selected scope. */
  isActiveInScope: boolean
}

export interface ICreateProfessionalPayload {
  name: string
  specialty?: string | null
  bio?: string | null
  weeklyHours: TWeeklyHours
  isActive?: boolean
}

export type TUpdateProfessionalPayload = Partial<
  Pick<ICreateProfessionalPayload, 'name' | 'specialty' | 'bio' | 'isActive'>
>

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

export interface IProfessionalFormValues {
  name: string
  specialty: string
  bio: string
  weeklyHours: TWeeklyHours
  isActive: boolean
}

export type TCalendarConnectionStatus = 'active' | 'reauth_required'

/** The Google calendar a professional's appointments are copied to. Never carries credentials. */
export interface IProfessionalCalendarConnection {
  connected: boolean
  status: TCalendarConnectionStatus | null
  accountEmail: string | null
  connectedAt: string | null
  lastErrorCode: string | null
}

export interface IStartCalendarConnectionResponse {
  authorizationUrl: string
}
