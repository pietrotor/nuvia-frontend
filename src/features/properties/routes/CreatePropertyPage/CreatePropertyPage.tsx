import { CreatePropertyFormStepper } from '@/features/properties/components'
import { routerManager } from '@/routes'
import { AdminRoutesEnum } from '@/utils'
import type { IProperty } from '@/features/properties/types'
import { BackButton } from '@/components'

export const CreatePropertyPage = () => {
  const handleSuccess = (property: IProperty) => {
    routerManager.to({
      name: AdminRoutesEnum.PROPERTIES_LIST
    })
  }

  const handleError = (error: any) => {
    console.error('Error creating property:', error)
  }

  return (
    <div className="mx-auto px-4 py-8">
      <div className="mb-6">
        <BackButton />
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Nueva Propiedad</h1>
        <p className="mt-2 text-sm text-gray-600">
          Completa la información para agregar una nueva propiedad al sistema
        </p>
      </div>

      <div className="rounded-lg bg-white p-6">
        <CreatePropertyFormStepper
          onSuccess={handleSuccess}
          onError={handleError}
        />
      </div>
    </div>
  )
}
