import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import {
  PropertyCategoryEnum,
  getPropertyTypesByCategory,
  PROPERTY_TYPE_OPTIONS
} from '@/features/properties/constants'
import type { PropertyTypeEnum } from '@/features/properties/types'

export const PropertyTypeStep = () => {
  const { setValue, watch, register, formState: { errors } } = useFormContext()
  const selectedType = watch('type') as PropertyTypeEnum | undefined

  // Determinar la categoría basándose en el tipo seleccionado
  const selectedCategory = useMemo(() => {
    if (!selectedType) return undefined
    const typeOption = PROPERTY_TYPE_OPTIONS.find(opt => opt.value === selectedType)
    return typeOption?.category
  }, [selectedType])

  const handleCategorySelect = (category: PropertyCategoryEnum) => {
    // No hacer nada si ya está seleccionada la categoría
    if (selectedCategory === category) return

    // Obtener el primer tipo de la categoría seleccionada
    const typesForCategory = getPropertyTypesByCategory(category)
    if (typesForCategory.length > 0) {
      setValue('type', typesForCategory[0].value, { shouldValidate: true })
    }
  }

  const handleTypeSelect = (type: PropertyTypeEnum) => {
    setValue('type', type, { shouldValidate: true })
  }

  const propertyTypes = selectedCategory
    ? getPropertyTypesByCategory(selectedCategory)
    : []

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-4">
      {/* Hidden field for validation */}
      <input
        type="hidden"
        {...register('type', { required: 'Por favor selecciona un tipo de propiedad' })}
      />

      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Tipo de propiedad
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Selecciona la categoría y tipo que mejor describe tu propiedad
        </p>
        {errors.type && (
          <p className="mt-2 text-sm text-red-600">
            {errors.type.message as string}
          </p>
        )}
      </div>

      {/* Category Selection */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <button
          type="button"
          onClick={() => handleCategorySelect(PropertyCategoryEnum.RESIDENTIAL)}
          className={`flex items-center gap-4 rounded-lg border p-8 text-left transition-all ${
            selectedCategory === PropertyCategoryEnum.RESIDENTIAL
              ? 'border-blue-500 bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-gray-300'
          }`}
        >
          <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${
            selectedCategory === PropertyCategoryEnum.RESIDENTIAL
              ? 'bg-blue-100 text-blue-600'
              : 'bg-gray-100 text-gray-600'
          }`}>
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              Residencial
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Edificios, casas, departamentos
            </p>
          </div>
          {selectedCategory === PropertyCategoryEnum.RESIDENTIAL && (
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600">
              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCategorySelect(PropertyCategoryEnum.COMMERCIAL)}
          className={`flex items-center gap-4 rounded-lg border p-8 text-left transition-all ${
            selectedCategory === PropertyCategoryEnum.COMMERCIAL
              ? 'border-purple-500 bg-purple-50 shadow-md'
              : 'border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-gray-300'
          }`}
        >
          <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${
            selectedCategory === PropertyCategoryEnum.COMMERCIAL
              ? 'bg-purple-100 text-purple-600'
              : 'bg-gray-100 text-gray-600'
          }`}>
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">Comercial</h3>
            <p className="mt-1 text-sm text-gray-600">
              Oficinas, locales, terrenos
            </p>
          </div>
          {selectedCategory === PropertyCategoryEnum.COMMERCIAL && (
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600">
              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      </div>

      {/* Property Type Selection */}
      {selectedCategory && (
        <div className="space-y-5">
          <h3 className="text-lg font-medium text-gray-900">
            Selecciona el tipo específico
          </h3>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {propertyTypes.map(type => (
              <button
                key={type.value}
                type="button"
                onClick={() => handleTypeSelect(type.value)}
                className={`relative rounded-lg border-2 p-5 text-center transition-all ${
                  selectedType === type.value
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {selectedType === type.value && (
                  <div className="absolute right-2 top-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                      <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
                <span className={`text-sm font-medium ${
                  selectedType === type.value ? 'text-blue-900' : 'text-gray-900'
                }`}>
                  {type.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
