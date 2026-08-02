import { useMutation } from '@tanstack/react-query'
import { edunoClient } from '@/lib/axios'

interface ICreateUnitDto {
  propertyId: string
  name: string
  description?: string
  floor?: string
  type: string
  rentPrice: number
  rentCurrency?: string
  totalArea: number
  bedrooms?: number
  bathrooms?: number
  features?: Record<string, any>
}

export const createUnit = async (data: ICreateUnitDto) => {
  const response = await edunoClient.post('/api/v1/units', data)
  return response.data
}

export const useCreateUnit = () => {
  return useMutation({
    mutationFn: createUnit
  })
}
