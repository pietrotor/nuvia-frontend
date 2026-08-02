import { IProperty } from '@/features/properties/types'

export interface ICreatePropertyRequest {
  name: string
  description: string
  address: string
  city: string
  country: string
  type: string
  currentStatus: string
  latitude?: number
  longitude?: number
  isActive?: boolean
}

export interface ICreatePropertyResponse {
  property: IProperty
  message: string
}
