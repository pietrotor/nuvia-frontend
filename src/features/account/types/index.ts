export interface IProfileFormValues {
  name: string
  phone: string | null
}

export interface IPasswordFormValues {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface IUpdateOwnProfilePayload {
  name?: string
  phone?: string | null
}

export interface IChangeOwnPasswordPayload {
  currentPassword: string
  newPassword: string
}
