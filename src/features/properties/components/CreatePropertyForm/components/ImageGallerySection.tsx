import { Typography, Upload } from 'design-system-eduno'

interface IImageGallerySectionProps {
  previewImages: string[]
  onImageChange: (files: FileList | null) => void
  onRemoveImage: (index: number) => void
}

export const ImageGallerySection = ({
  previewImages,
  onImageChange,
  onRemoveImage
}: IImageGallerySectionProps) => {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-4">
        <Typography variant="h5" className="font-semibold text-gray-900">
          Galería de Imágenes
        </Typography>
        <p className="mt-1 text-sm text-gray-600">
          Agrega fotos de la propiedad (máximo 10 imágenes)
        </p>
      </div>

      <div className="p-6">
        {/* Área de carga */}
        <div className="relative">
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            id="image-upload"
            onChange={e => onImageChange(e.target.files)}
          />
          <label
            htmlFor="image-upload"
            className="group flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-10 transition-all hover:border-blue-400 hover:bg-blue-50"
          >
            <div className="rounded-full bg-blue-100 p-4 transition-transform group-hover:scale-110">
              <Upload className="h-8 w-8 text-blue-600" />
            </div>
            <p className="mt-4 text-sm font-medium text-gray-700">
              Arrastra imágenes aquí o{' '}
              <span className="text-blue-600">haz clic para seleccionar</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">PNG, JPG, JPEG hasta 5MB</p>
          </label>
        </div>

        {/* Grid de imágenes */}
        {previewImages.length > 0 && (
          <div className="mt-6">
            <p className="mb-4 text-sm font-medium text-gray-700">
              {previewImages.length} imagen{previewImages.length !== 1 && 'es'}{' '}
              seleccionada{previewImages.length !== 1 && 's'}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {previewImages.map((preview, index) => (
                <div
                  key={index}
                  className="group relative aspect-square overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-100 transition-all hover:border-blue-400 hover:shadow-lg"
                >
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  <button
                    type="button"
                    onClick={() => onRemoveImage(index)}
                    className="absolute right-2 top-2 rounded-full bg-red-500 px-3 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all hover:bg-red-600 group-hover:opacity-100"
                  >
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {previewImages.length === 0 && (
          <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
            <p className="text-sm text-gray-600">Aún no has agregado imágenes</p>
          </div>
        )}
      </div>
    </div>
  )
}
