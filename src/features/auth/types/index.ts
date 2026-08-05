export interface ILoginForm {
  email: string
  password: string
  rememberMe: boolean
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
