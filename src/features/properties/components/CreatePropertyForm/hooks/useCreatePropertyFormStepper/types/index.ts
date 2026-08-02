import type { PropertyTypeEnum } from '@/features/properties/types'

export interface IUnitFormData {
  name: string
  description?: string
  floor?: string
  type: string
  rentPrice: number
  rentCurrency?: string
  totalArea: number
  bedrooms?: number
  bathrooms?: number
}

export interface IPropertyFormData {
  name: string
  description: string
  address: string
  city: string
  country: string
  latitude: number
  longitude: number
  type: PropertyTypeEnum
  isActive: boolean
  units: IUnitFormData[]
}

export interface IUseCreatePropertyFormStepperProps {
  onSuccess?: (property: any) => void
  onError?: (error: any) => void
}
