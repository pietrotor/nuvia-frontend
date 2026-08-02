import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { useCreateProperty, useCreateUnit } from '@/features/properties/services'
import type { IUseCreatePropertyFormStepperProps, IPropertyFormData } from './types'

export const useCreatePropertyFormStepper = ({
  onSuccess,
  onError
}: IUseCreatePropertyFormStepperProps) => {
  const methods = useForm<IPropertyFormData>({
    mode: 'onChange',
    defaultValues: {
      country: 'Bolivia',
      isActive: true,
      units: []
    }
  })

  const createPropertyMutation = useCreateProperty()
  const createUnitMutation = useCreateUnit()

  const handleSubmit = methods.handleSubmit(async (data) => {
    try {
      // Step 1: Create property
      const property = await createPropertyMutation.mutateAsync({
        name: data.name,
        description: data.description,
        address: data.address,
        city: data.city,
        country: data.country,
        latitude: data.latitude,
        longitude: data.longitude,
        type: data.type,
        isActive: data.isActive
      })

      // Step 2: Create all units in parallel
      if (data.units && data.units.length > 0) {
        const unitPromises = data.units.map(unit =>
          createUnitMutation.mutateAsync({
            propertyId: property.id,
            name: unit.name,
            description: unit.description,
            floor: unit.floor,
            type: unit.type,
            rentPrice: unit.rentPrice,
            rentCurrency: unit.rentCurrency || 'USD',
            totalArea: unit.totalArea,
            bedrooms: unit.bedrooms || 0,
            bathrooms: unit.bathrooms || 0
          })
        )

        await Promise.all(unitPromises)
      }

      toast.success('Propiedad creada exitosamente')
      methods.reset()
      onSuccess?.(property)
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Error al crear la propiedad'
      toast.error(errorMessage)
      onError?.(error)
    }
  })

  return {
    methods,
    handleSubmit,
    isSubmitting: createPropertyMutation.isPending || createUnitMutation.isPending
  }
}
