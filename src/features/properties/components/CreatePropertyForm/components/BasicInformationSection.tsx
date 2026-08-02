import { useFormContext } from 'react-hook-form'
import { Input, Typography } from 'design-system-eduno'
import type { ICreatePropertyForm } from '../types'

export const BasicInformationSection = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<ICreatePropertyForm>()

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-4">
        <Typography variant="h5" className="font-semibold text-gray-900">
          Información Básica
        </Typography>
        <p className="mt-1 text-sm text-gray-600">
          Describe los detalles principales de la propiedad
        </p>
      </div>

      <div className="space-y-5 p-6">
        <Input
          label="Nombre de la Propiedad"
          placeholder="Ej: Torre Empresarial Central"
          error={errors.name?.message}
          hasError={!!errors.name}
          {...register('name', {
            required: 'El nombre es requerido',
            minLength: {
              value: 3,
              message: 'Mínimo 3 caracteres'
            },
            maxLength: {
              value: 100,
              message: 'Máximo 100 caracteres'
            }
          })}
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Descripción
          </label>
          <textarea
            rows={5}
            placeholder="Describe las características más relevantes: ubicación estratégica, amenidades, estado de conservación..."
            className={`w-full resize-none rounded-lg border px-4 py-3 text-sm leading-relaxed shadow-sm transition-all focus:outline-none focus:ring-2 ${
              errors.description
                ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-100'
                : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-500 focus:ring-blue-100'
            }`}
            {...register('description', {
              required: 'La descripción es requerida',
              minLength: {
                value: 10,
                message: 'Mínimo 10 caracteres'
              },
              maxLength: {
                value: 500,
                message: 'Máximo 500 caracteres'
              }
            })}
          />
          {errors.description && (
            <p className="mt-2 text-sm text-red-600">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
