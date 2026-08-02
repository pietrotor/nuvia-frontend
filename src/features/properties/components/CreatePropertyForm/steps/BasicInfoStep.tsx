import { useFormContext } from 'react-hook-form'
import { Input, Textarea } from 'design-system-eduno'

export const BasicInfoStep = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Información básica
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Completa los datos principales de tu propiedad
        </p>
      </div>

      <div className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Nombre de la propiedad <span className="text-red-500">*</span>
          </label>
          <Input
            {...register('name', { required: 'El nombre es requerido' })}
            placeholder="Ej: Edificio Central"
            className="mt-1"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">
              {errors.name.message as string}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Un nombre descriptivo que identifique la propiedad
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Descripción <span className="text-red-500">*</span>
          </label>
          <Textarea
            {...register('description', {
              required: 'La descripción es requerida'
            })}
            placeholder="Describe las características principales de la propiedad..."
            rows={5}
            className="mt-1"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">
              {errors.description.message as string}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Incluye detalles como amenidades, servicios, características especiales, etc.
          </p>
        </div>
      </div>
    </div>
  )
}
