import type { IMoney } from '@/types'

export interface IService {
  id: string
  name: string
  description: string | null
  keywords: string[]
  durationMinutes: number
  price: IMoney
  requiresDeposit: boolean
  depositAmount: IMoney | null
  depositPercent: number | null
  depositQrId: string | null
  professionalIds: string[]
  clientChoosesProfessional: boolean
  isActive: boolean
}

export interface ICreateServicePayload {
  name: string
  description?: string | null
  keywords?: string[]
  durationMinutes: number
  price: string
  requiresDeposit?: boolean
  depositAmount?: string | null
  depositPercent?: number | null
  clientChoosesProfessional?: boolean
  professionalIds: string[]
  isActive?: boolean
}

export type TUpdateServicePayload = Partial<ICreateServicePayload>

export interface IServiceFormValues {
  name: string
  description: string
  keywordsText: string
  durationMinutes: number
  price: string
  requiresDeposit: boolean
  depositMode: 'amount' | 'percent'
  depositAmount: string
  depositPercent: string
  clientChoosesProfessional: boolean
  professionalIds: string[]
  isActive: boolean
}
