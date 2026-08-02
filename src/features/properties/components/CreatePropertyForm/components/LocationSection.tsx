import { useFormContext } from 'react-hook-form'
import { Input, Typography } from 'design-system-eduno'
import type { ICreatePropertyForm } from '../types'

export const LocationSection = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<ICreatePropertyForm>()

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-4">
        <Typography variant="h5" className="font-semibold text-gray-900">
          Ubicación
        </Typography>
        <p className="mt-1 text-sm text-gray-600">
          Dirección y localización geográfica
        </p>
      </div>

      <div className="space-y-5 p-6">
        <Input
          label="Dirección Completa"
          placeholder="Ej: Calle Principal 123, Torre A, Piso 5"
          error={errors.address?.message}
          hasError={!!errors.address}
          {...register('address', {
            required: 'La dirección es requerida',
            minLength: {
              value: 5,
              message: 'Mínimo 5 caracteres'
            }
          })}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Ciudad"
            placeholder="Ej: Madrid"
            error={errors.city?.message}
            hasError={!!errors.city}
            {...register('city', {
              required: 'La ciudad es requerida',
              minLength: {
                value: 2,
                message: 'Mínimo 2 caracteres'
              }
            })}
          />

          <Input
            label="País"
            placeholder="Ej: España"
            error={errors.country?.message}
            hasError={!!errors.country}
            {...register('country', {
              required: 'El país es requerido',
              minLength: {
                value: 2,
                message: 'Mínimo 2 caracteres'
              }
            })}
          />
        </div>

        {/* Coordenadas GPS */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
          <p className="mb-4 text-sm font-medium text-gray-700">
            Coordenadas GPS (Opcional)
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Latitud"
              type="number"
              step="any"
              placeholder="-34.603722"
              error={errors.latitude?.message}
              hasError={!!errors.latitude}
              {...register('latitude', {
                min: { value: -90, message: 'Entre -90 y 90' },
                max: { value: 90, message: 'Entre -90 y 90' },
                valueAsNumber: true
              })}
            />

            <Input
              label="Longitud"
              type="number"
              step="any"
              placeholder="-58.381592"
              error={errors.longitude?.message}
              hasError={!!errors.longitude}
              {...register('longitude', {
                min: { value: -180, message: 'Entre -180 y 180' },
                max: { value: 180, message: 'Entre -180 y 180' },
                valueAsNumber: true
              })}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
