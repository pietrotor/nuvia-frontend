import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { PropertyStatus, PropertyTypeEnum } from '@/features/properties/types'
import { useCreateProperty } from '@/features/properties/services'
import type {
  ICreatePropertyForm,
  IUseCreatePropertyFormProps
} from '../../types'

export const useCreatePropertyForm = ({
  onSuccess,
  onError
}: IUseCreatePropertyFormProps = {}) => {
  const [previewImages, setPreviewImages] = useState<string[]>([])

  const { mutateAsync: createProperty, isPending } = useCreateProperty()

  const methods = useForm<ICreatePropertyForm>({
    defaultValues: {
      name: '',
      description: '',
      address: '',
      city: '',
      country: '',
      type: PropertyTypeEnum.HOUSE,
      currentStatus: PropertyStatus.AVAILABLE,
      latitude: undefined,
      longitude: undefined,
      images: []
    }
  })

  const handleImageChange = (files: FileList | null) => {
    if (!files) return

    const filesArray = Array.from(files)
    const currentImages = methods.watch('images') || []
    const newImages = [...currentImages, ...filesArray]

    methods.setValue('images', newImages)

    // Crear previews para las nuevas imágenes
    const newPreviews = filesArray.map(file => URL.createObjectURL(file))
    setPreviewImages(prev => [...prev, ...newPreviews])
  }

  const removeImage = (index: number) => {
    const currentImages = methods.watch('images') || []
    const newImages = currentImages.filter((_, i) => i !== index)
    methods.setValue('images', newImages)

    // Actualizar previews
    const newPreviews = previewImages.filter((_, i) => i !== index)

    // Liberar memoria del preview removido
    URL.revokeObjectURL(previewImages[index])

    setPreviewImages(newPreviews)
  }

  const onSubmit = async (data: ICreatePropertyForm) => {
    try {
      const propertyData = {
        name: data.name,
        description: data.description,
        address: data.address,
        city: data.city,
        country: data.country,
        type: data.type,
        currentStatus: data.currentStatus,
        latitude: data.latitude,
        longitude: data.longitude,
        isActive: true
      }

      const result = await createProperty(propertyData)

      onSuccess?.(result.property)
      methods.reset()

      // Limpiar previews
      previewImages.forEach(url => URL.revokeObjectURL(url))
      setPreviewImages([])
    } catch (error) {
      onError?.(error)
    }
  }

  return {
    methods,
    handleSubmit: methods.handleSubmit(onSubmit),
    isSubmitting: isPending,
    previewImages,
    handleImageChange,
    removeImage
  }
}
