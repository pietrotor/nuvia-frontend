import { useState } from 'react'
import { useFormContext, useFieldArray } from 'react-hook-form'
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'design-system-eduno'

const UNIT_TYPES = [
  { value: 'RESIDENTIAL', label: 'Residencial' },
  { value: 'COMMERCIAL', label: 'Comercial' },
  { value: 'OFFICE', label: 'Oficina' },
  { value: 'WAREHOUSE', label: 'Bodega' },
  { value: 'LAND', label: 'Terreno' },
  { value: 'RETAIL', label: 'Retail' },
  { value: 'OTHER', label: 'Otro' }
]

const CURRENCIES = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'BOB', label: 'BOB (Bs.)' }
]

export const UnitsStep = () => {
  const { register, control, formState: { errors } } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'units'
  })

  const [expandedUnit, setExpandedUnit] = useState<number | null>(null)

  const addUnit = () => {
    append({
      name: '',
      description: '',
      floor: '',
      type: 'RESIDENTIAL',
      rentPrice: '',
      rentCurrency: 'USD',
      totalArea: '',
      bedrooms: 0,
      bathrooms: 0
    })
    setExpandedUnit(fields.length)
  }

  const toggleUnit = (index: number) => {
    setExpandedUnit(expandedUnit === index ? null : index)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 py-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Unidades de la propiedad
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Agrega las unidades disponibles para alquiler (departamentos, oficinas, locales, etc.)
          </p>
          {errors.units && !Array.isArray(errors.units) && (
            <p className="mt-2 text-sm text-red-600">
              {errors.units.message as string}
            </p>
          )}
        </div>
        {fields.length > 0 && (
          <Button type="button" onClick={addUnit}>
            + Agregar unidad
          </Button>
        )}
      </div>

      {fields.length === 0 && (
        <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-200">
            <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="mt-4 text-sm font-medium text-gray-900">
            No hay unidades agregadas
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Comienza agregando la primera unidad de la propiedad
          </p>
          <Button type="button" onClick={addUnit} className="mt-4" variant="outline">
            Agregar primera unidad
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="rounded-lg border border-gray-200 bg-white"
          >
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <button
                type="button"
                onClick={() => toggleUnit(index)}
                className="flex flex-1 items-center gap-2 text-left"
              >
                <svg
                  className={`h-5 w-5 text-gray-400 transition-transform ${
                    expandedUnit === index ? 'rotate-90' : ''
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium text-gray-900">
                  Unidad #{index + 1}
                </span>
              </button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => remove(index)}
                className="text-red-600 hover:text-red-700"
              >
                Eliminar
              </Button>
            </div>

            {expandedUnit === index && (
              <div className="bg-gray-50 p-6">
                <div className="space-y-6">
                  {/* Información básica */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Información básica</h4>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Nombre/Número <span className="text-red-500">*</span>
                        </label>
                        <Input
                          {...register(`units.${index}.name`, {
                            required: 'El nombre es requerido'
                          })}
                          placeholder="Ej: Depto 101"
                          className="mt-1"
                        />
                        {errors.units?.[index]?.name && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.units[index].name.message as string}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Tipo <span className="text-red-500">*</span>
                        </label>
                        <Select
                          defaultValue="RESIDENTIAL"
                          onValueChange={(value) => {
                            register(`units.${index}.type`).onChange({
                              target: { value, name: `units.${index}.type` }
                            })
                          }}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {UNIT_TYPES.map(type => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Piso
                        </label>
                        <Input
                          {...register(`units.${index}.floor`)}
                          placeholder="Ej: 1, PB, -1"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Área Total (m²) <span className="text-red-500">*</span>
                        </label>
                        <Input
                          {...register(`units.${index}.totalArea`, {
                            required: 'El área es requerida',
                            valueAsNumber: true
                          })}
                          type="number"
                          step="0.01"
                          placeholder="85.5"
                          className="mt-1"
                        />
                        {errors.units?.[index]?.totalArea && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.units[index].totalArea.message as string}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Precio */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Precio de alquiler</h4>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Precio <span className="text-red-500">*</span>
                        </label>
                        <Input
                          {...register(`units.${index}.rentPrice`, {
                            required: 'El precio es requerido',
                            valueAsNumber: true
                          })}
                          type="number"
                          step="0.01"
                          placeholder="1500"
                          className="mt-1"
                        />
                        {errors.units?.[index]?.rentPrice && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.units[index].rentPrice.message as string}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Moneda
                        </label>
                        <Select
                          defaultValue="USD"
                          onValueChange={(value) => {
                            register(`units.${index}.rentCurrency`).onChange({
                              target: { value, name: `units.${index}.rentCurrency` }
                            })
                          }}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CURRENCIES.map(currency => (
                              <SelectItem key={currency.value} value={currency.value}>
                                {currency.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Características */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Características</h4>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Dormitorios
                        </label>
                        <Input
                          {...register(`units.${index}.bedrooms`, {
                            valueAsNumber: true
                          })}
                          type="number"
                          min="0"
                          defaultValue={0}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Baños
                        </label>
                        <Input
                          {...register(`units.${index}.bathrooms`, {
                            valueAsNumber: true
                          })}
                          type="number"
                          min="0"
                          defaultValue={0}
                          className="mt-1"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Descripción
                        </label>
                        <Input
                          {...register(`units.${index}.description`)}
                          placeholder="Descripción adicional de la unidad..."
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
