import type { IMoney } from '@/types'

export enum BookingQuestionKindEnum {
  TEXT = 'text',
  YES_NO = 'yes_no'
}

export interface IServiceBookingQuestion {
  id: string
  prompt: string
  kind: BookingQuestionKindEnum
  isRequired: boolean
  sortOrder: number
  isActive: boolean
}

export interface IServiceBookingQuestionInput {
  id?: string
  prompt: string
  kind: BookingQuestionKindEnum
  isRequired: boolean
  sortOrder: number
  isActive?: boolean
}

export interface IService {
  id: string
  name: string
  description: string | null
  /** What the agent may tell about the service, relayed as written. */
  includes: string | null
  excludes: string | null
  preparation: string | null
  keywords: string[]
  durationMinutes: number
  price: IMoney
  requiresDeposit: boolean
  depositAmount: IMoney | null
  depositPercent: number | null
  depositQrId: string | null
  professionalIds: string[]
  bookingQuestions: IServiceBookingQuestion[]
  clientChoosesProfessional: boolean
  isActive: boolean
}

export interface ICreateServicePayload {
  name: string
  description?: string | null
  includes?: string | null
  excludes?: string | null
  preparation?: string | null
  keywords?: string[]
  durationMinutes: number
  price: string
  requiresDeposit?: boolean
  depositAmount?: string | null
  depositPercent?: number | null
  clientChoosesProfessional?: boolean
  professionalIds: string[]
  bookingQuestions?: IServiceBookingQuestionInput[]
  isActive?: boolean
}

export type TUpdateServicePayload = Partial<ICreateServicePayload>

export interface IServiceBookingQuestionFormValues {
  /** Present when editing an existing question. */
  id?: string
  prompt: string
  kind: BookingQuestionKindEnum
  isRequired: boolean
  isActive: boolean
}

export interface IServiceFormValues {
  name: string
  description: string
  includes: string
  excludes: string
  preparation: string
  keywordsText: string
  durationMinutes: number
  price: string
  requiresDeposit: boolean
  depositMode: 'amount' | 'percent'
  depositAmount: string
  depositPercent: string
  clientChoosesProfessional: boolean
  professionalIds: string[]
  bookingQuestions: IServiceBookingQuestionFormValues[]
  isActive: boolean
}
