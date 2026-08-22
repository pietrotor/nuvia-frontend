import type { IUser, UserRoleEnum } from '@/features/auth/types'

export type ITenantUser = IUser & {
  professionalId: string | null
}

export type TTenantUserRole = UserRoleEnum.OWNER | UserRoleEnum.STAFF

export interface ICreateUserPayload {
  name: string
  email: string
  password: string
  role: TTenantUserRole
  phone?: string
}

export interface IUpdateUserRolePayload {
  role: TTenantUserRole
}

export interface IUserFormValues {
  name: string
  email: string
  password: string
  phone: string | null
  role: TTenantUserRole
}

export interface IUserRoleFormValues {
  role: TTenantUserRole
}
