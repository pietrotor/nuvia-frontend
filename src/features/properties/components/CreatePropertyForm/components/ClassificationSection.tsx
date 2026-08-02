import { useFormContext, Controller } from 'react-hook-form'
import { Selector, Typography } from 'design-system-eduno'
import {
  propertyTypeOptions,
  statusOptions
} from '@/features/properties/constants'
import type { ICreatePropertyForm } from '../types'

export const ClassificationSection = () => {
  const {
    control,
    formState: { errors }
  } = useFormContext<ICreatePropertyForm>()

  return (
    <div className="sticky top-6 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-4">
        <Typography variant="h5" className="font-semibold text-gray-900">
          Clasificación
        </Typography>
        <p className="mt-1 text-sm text-gray-600">
          Tipo y estado de la propiedad
        </p>
      </div>

      <div className="space-y-6 p-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Tipo de Propiedad
          </label>
          <Controller
            name="type"
            control={control}
            rules={{ required: 'El tipo es requerido' }}
            render={({ field }) => (
              <Selector
                options={propertyTypeOptions}
                value={field.value}
                onValueChange={field.onChange}
                placeholder="Selecciona el tipo"
                error={!!errors.type}
              />
            )}
          />
          {errors.type && (
            <p className="mt-2 text-sm text-red-600">{errors.type.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Estado Actual
          </label>
          <Controller
            name="currentStatus"
            control={control}
            rules={{ required: 'El estado es requerido' }}
            render={({ field }) => (
              <Selector
                options={statusOptions}
                value={field.value}
                onValueChange={field.onChange}
                placeholder="Selecciona el estado"
                error={!!errors.currentStatus}
              />
            )}
          />
          {errors.currentStatus && (
            <p className="mt-2 text-sm text-red-600">
              {errors.currentStatus.message}
            </p>
          )}
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p className="text-xs font-medium text-blue-900">Consejos útiles</p>
          <ul className="mt-2 space-y-1 text-xs text-blue-800">
            <li>• Completa todos los campos requeridos</li>
            <li>• Agrega imágenes de alta calidad</li>
            <li>• Verifica que la dirección sea correcta</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
