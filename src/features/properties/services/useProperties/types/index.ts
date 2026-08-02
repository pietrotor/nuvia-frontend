import { PropertyTypeEnum } from '@/features/properties/types'

export interface IPropertiesQueryParams {
  page?: number
  limit?: number
  search?: string
  type?: PropertyTypeEnum
}
