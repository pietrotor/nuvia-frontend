import { DataTable, FilterModeEnum } from 'design-system-eduno'

import { usePropertiesColumns } from './hooks/usePropertiesColumns'
import type { TPropertiesTableProps } from './types'

export const PropertiesTable = ({
  data,
  isLoading,
  onUpdate,
  onDelete,
  onPageChange,
  isFetching,
  limit,
  page,
  total,
  totalPages,
  onLimitChange,
  onSearchChange,
  toolbar,
  toolbarPosition,
  search
}: TPropertiesTableProps) => {
  const columns = usePropertiesColumns({ onUpdate, onDelete })

  return (
    <DataTable
      data={data}
      columns={columns}
      isLoading={isLoading}
      configuration={{
        searchLabel: 'Buscar propiedades...',
        pagination: {
          currentPage: page,
          onChangePage: onPageChange,
          onChangeRows: onLimitChange,
          rowsPerPage: limit,
          total
        },
        search: {
          onSearch: search.onSearch,
          query: search.query,
          onClearSearch: search.onClearSearch
        }
      }}
      isFetching={isFetching}
      filterMode={FilterModeEnum.SERVER}
    />
  )
}
