import { PropertyStatus, PropertyTypeEnum } from '@/features/properties/types'

export interface ICreatePropertyForm {
  name: string
  description: string
  address: string
  city: string
  country: string
  type: PropertyTypeEnum
  currentStatus: PropertyStatus
  latitude?: number
  longitude?: number
  images?: File[]
}

export interface ICreatePropertyRequest {
  name: string
  description: string
  address: string
  city: string
  country: string
  type: PropertyTypeEnum
  currentStatus: PropertyStatus
  latitude?: number
  longitude?: number
  isActive: boolean
}

export interface IUseCreatePropertyFormProps {
  onSuccess?: (property: any) => void
  onError?: (error: any) => void
}

export interface ICreatePropertyFormStepperProps {
  onSuccess?: (property: any) => void
  onError?: (error: any) => void
}
