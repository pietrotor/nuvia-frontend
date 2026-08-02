export interface ILoginForm {
  email: string
  password: string
  rememberMe: boolean
}

export interface ILoginRequest {
  email: string
  password: string
}

export interface ILoginResponse extends IUser {
  token: string
}

export enum UserRolesEnum {
  ADMIN = 'ADMIN',
  USER = 'USER',
  SUPER_USER = 'superUser'
}

export interface IUser {
  id: string
  name: string
  lastName: string
  email: string
  phoneNumber: string
  password: string
  roles: UserRolesEnum[]
}
