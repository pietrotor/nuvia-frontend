import { FormProvider } from 'react-hook-form'
import { Button } from 'design-system-eduno'
import { useCreatePropertyForm } from './hooks/useCreatePropertyForm'
import {
  BasicInformationSection,
  LocationSection,
  ImageGallerySection,
  ClassificationSection
} from './components'
import type { IUseCreatePropertyFormProps } from './types'

interface ICreatePropertyFormProps extends IUseCreatePropertyFormProps {
  onCancel?: () => void
}

export const CreatePropertyForm = ({
  onSuccess,
  onError,
  onCancel
}: ICreatePropertyFormProps) => {
  const {
    methods,
    handleSubmit,
    isSubmitting,
    previewImages,
    handleImageChange,
    removeImage
  } = useCreatePropertyForm({ onSuccess, onError })

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Grid principal - 2 columnas en desktop */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Columna izquierda - Información principal (2/3) */}
          <div className="space-y-6 xl:col-span-2">
            <BasicInformationSection />
            <LocationSection />
            <ImageGallerySection
              previewImages={previewImages}
              onImageChange={handleImageChange}
              onRemoveImage={removeImage}
            />
          </div>

          {/* Sidebar derecha - Clasificación (1/3) */}
          <div className="xl:col-span-1">
            <ClassificationSection />
          </div>
        </div>

        {/* Barra de acciones */}
        <div className="border-t border-gray-200 bg-white pt-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              Los campos marcados son obligatorios
            </p>
            <div className="flex gap-3">
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  disabled={isSubmitting}
                >
                  Cancelar
                </Button>
              )}
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : 'Guardar Propiedad'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
