import { Button, Plus } from 'design-system-eduno'

import { PropertiesTable } from '@/features/properties/components'
import { useProperties } from '@/features/properties/services'
import { usePagination } from '@/hooks/usePagination'
import { routerManager } from '@/routes'
import { AdminRoutesEnum } from '@/utils'
import type { IProperty } from '@/features/properties/types'

export const PropertiesListPage = () => {
  const { values, filters } = usePagination()

  const { data, isLoading, isFetching } = useProperties({
    params: {
      page: values.currentPage,
      limit: values.rowsPerPage,
      search: values.querySearch || undefined
    }
  })

  const handleUpdate = (property: IProperty) => {
    console.log('Editar propiedad:', property)
    // TODO: Implementar modal o navegación para editar
  }

  const handleDelete = (property: IProperty) => {
    console.log('Eliminar propiedad:', property)
    // TODO: Implementar confirmación y eliminación
  }

  const handleAddNew = () => {
    routerManager.to({
      name: AdminRoutesEnum.CREATE_PROPERTY
    })
  }

  return (
    <div className="ed-container ed-mx-auto ed-py-8 ed-px-4">
      {/* Header */}
      <div className="ed-flex ed-justify-between ed-items-start ed-mb-8">
        <div>
          <h1 className="ed-text-3xl ed-font-bold ed-text-gray-900 ed-mb-2">
            Gestión de Propiedades
          </h1>
          <p className="ed-text-gray-600">
            Visualiza, busca y administra todas tus propiedades.
          </p>
        </div>

        <Button
          onClick={handleAddNew}
          className="ed-flex ed-items-center ed-gap-2"
        >
          <Plus className="ed-h-4 ed-w-4" />
          Añadir Nueva Propiedad
        </Button>
      </div>

      <div className="ed-bg-white ed-rounded-lg ed-shadow">
        <PropertiesTable
          data={data?.data ?? []}
          isLoading={isLoading}
          isFetching={isFetching ?? false}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          total={data?.total ?? 0}
          totalPages={data?.totalPages ?? 0}
          page={values.currentPage}
          limit={values.rowsPerPage}
          search={{
            query: values.query,
            onSearch: filters.onChangeQuery
          }}
          onPageChange={filters.onChangePage}
          onLimitChange={filters.onChangeRows}
          onSearchChange={filters.onChangeQuery}
        />
      </div>
    </div>
  )
}
