import type { TWeeklyHours } from '@/types/schedule.types'

// Working hours are not here on purpose: they belong to the branch the professional was
// assigned to, so they travel with that assignment. See features/branches.
export interface IProfessional {
  id: string
  name: string
  isActive: boolean
  /** Relative API path to the avatar, or null when none was uploaded. */
  avatarUrl: string | null
}

export interface ICreateProfessionalPayload {
  name: string
  weeklyHours: TWeeklyHours
  isActive?: boolean
}

export type TUpdateProfessionalPayload = Partial<
  Pick<ICreateProfessionalPayload, 'name' | 'isActive'>
>

export interface IProfessionalFormValues {
  name: string
  weeklyHours: TWeeklyHours
  isActive: boolean
}
