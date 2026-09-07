import type { AppointmentStatusEnum } from '@/features/appointments/types'

export interface ILoginForm {
  email: string
  password: string
  rememberMe: boolean
}

export interface ILoginAgendaEntry {
  // HH:mm so rows and the now line order by string compare
  time: string
  client: string
  service: string
  status: AppointmentStatusEnum
  // Slot the assistant books in the conversation; lands while the loop runs
  isJustBooked?: boolean
}

export interface ILoginStoryScenario {
  client: string
  assistant: string
  booked: ILoginAgendaEntry
}

// Ordered so a step can be compared with `>=`
export enum LoginStoryStepEnum {
  IDLE = 0,
  CLIENT = 1,
  TYPING = 2,
  ASSISTANT = 3,
  BOOKED = 4
}

export interface ILoginRequest {
  email: string
  password: string
}

export interface ILoginResponse {
  token: string
  user: IUser
}

export enum UserRoleEnum {
  OWNER = 'owner',
  STAFF = 'staff',
  SUPERADMIN = 'superadmin'
}

/**
 * What a guard is allowed to conclude about the current session. `unreachable` is not
 * `anonymous`: the API could not be asked, which says nothing about whether the token is good.
 */
export type TSessionVerdict =
  'anonymous' | 'resolving' | 'unreachable' | 'authenticated'

export interface ISessionSignals {
  hasToken: boolean
  hasUser: boolean
  isResolving: boolean
  isRejected: boolean
  hasError: boolean
}

export interface IUser {
  id: string
  // null for superadmin: it belongs to the platform, not to a business
  tenantId: string | null
  name: string
  email: string
  phone: string | null
  role: UserRoleEnum
  isActive: boolean
}
