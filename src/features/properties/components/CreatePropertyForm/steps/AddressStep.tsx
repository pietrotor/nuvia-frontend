import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'design-system-eduno'

const BOLIVIA_CITIES = [
  { value: 'Santa Cruz', label: 'Santa Cruz de la Sierra' },
  { value: 'La Paz', label: 'La Paz' },
  { value: 'Cochabamba', label: 'Cochabamba' },
  { value: 'Sucre', label: 'Sucre' },
  { value: 'Oruro', label: 'Oruro' },
  { value: 'Potosí', label: 'Potosí' },
  { value: 'Tarija', label: 'Tarija' },
  { value: 'Beni', label: 'Beni' },
  { value: 'Pando', label: 'Pando' }
]

const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  'Santa Cruz': { lat: -17.783298, lng: -63.182127 },
  'La Paz': { lat: -16.5, lng: -68.15 },
  'Cochabamba': { lat: -17.3895, lng: -66.1568 },
  'Sucre': { lat: -19.0196, lng: -65.2619 },
  'Oruro': { lat: -17.9833, lng: -67.15 },
  'Potosí': { lat: -19.5836, lng: -65.7531 },
  'Tarija': { lat: -21.5355, lng: -64.7296 },
  'Beni': { lat: -14.8333, lng: -64.9 },
  'Pando': { lat: -11.0267, lng: -68.7692 }
}

export const AddressStep = () => {
  const {
    register,
    setValue,
    watch,
    formState: { errors }
  } = useFormContext()

  const selectedCity = watch('city')
  const address = watch('address')
  const latitude = watch('latitude')
  const longitude = watch('longitude')

  const [mapCenter, setMapCenter] = useState({ lat: -17.783298, lng: -63.182127 })

  const handleCityChange = (city: string) => {
    setValue('city', city, { shouldValidate: true })
    const coordinates = CITY_COORDINATES[city]
    if (coordinates) {
      setValue('latitude', coordinates.lat, { shouldValidate: true })
      setValue('longitude', coordinates.lng, { shouldValidate: true })
      setMapCenter(coordinates)
    }
  }

  const handleMapClick = (lat: number, lng: number) => {
    setValue('latitude', lat)
    setValue('longitude', lng)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Ubicación de la propiedad
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Proporciona la dirección completa donde se encuentra la propiedad
        </p>
      </div>

      <div className="space-y-6">
        {/* Country - Fixed */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            País
          </label>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-gray-600">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Bolivia</span>
          </div>
          <input type="hidden" {...register('country')} value="Bolivia" />
        </div>

        {/* City Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ciudad <span className="text-red-500">*</span>
          </label>
          <input type="hidden" {...register('city', { required: 'Por favor selecciona una ciudad' })} />
          <Select value={selectedCity} onValueChange={handleCityChange}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Selecciona una ciudad" />
            </SelectTrigger>
            <SelectContent>
              {BOLIVIA_CITIES.map(city => (
                <SelectItem key={city.value} value={city.value}>
                  {city.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.city && (
            <p className="mt-1 text-sm text-red-600">
              {errors.city.message as string}
            </p>
          )}
        </div>

        {/* Address Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Dirección <span className="text-red-500">*</span>
          </label>
          <Input
            {...register('address', { required: 'Por favor ingresa una dirección' })}
            placeholder="Ej: Av. San Martín #123, entre 2do y 3er anillo"
            className="mt-1"
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">
              {errors.address.message as string}
            </p>
          )}
        </div>

        {/* Hidden fields for coordinates with validation */}
        <input
          type="hidden"
          {...register('latitude', {
            required: 'Por favor selecciona una ciudad para establecer las coordenadas',
            valueAsNumber: true
          })}
        />
        <input
          type="hidden"
          {...register('longitude', {
            required: 'Por favor selecciona una ciudad para establecer las coordenadas',
            valueAsNumber: true
          })}
        />

        {/* Map Section */}
        {selectedCity && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación en el mapa
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Haz clic en el mapa para ajustar la ubicación exacta de la propiedad
            </p>
            <div className="rounded-lg border-2 border-gray-300 overflow-hidden">
              <iframe
                src={`https://www.google.com/maps?q=${latitude || mapCenter.lat},${longitude || mapCenter.lng}&hl=es&z=15&output=embed`}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              />
            </div>
            {latitude && longitude && (
              <p className="mt-2 text-xs text-gray-500">
                Coordenadas: {latitude.toFixed(6)}, {longitude.toFixed(6)}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
