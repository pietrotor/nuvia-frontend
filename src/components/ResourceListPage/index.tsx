import {
  DataTable,
  FilterModeEnum,
  type TColumnDef,
  type IDataTableConfiguration
} from 'design-system-eduno'
import { useMemo, type ReactNode } from 'react'

import {
  ResourceListShell,
  type IResourceListShellProps
} from '@/components/ResourceListShell'

export interface IResourceListPageProps<TData> extends Omit<
  IResourceListShellProps,
  'content' | 'showContent' | 'toolbar'
> {
  data: TData[]
  columns: TColumnDef<TData>[]
  configuration: IDataTableConfiguration
  /** Column ids the header can sort, from `useResourceTable`. */
  sortableColumnIds?: string[]
  isFetching?: boolean
  /** See `showContent` in the shell: skip the table when a prerequisite is missing. */
  showTable?: boolean
  /** Opens the record from any non-interactive part of the row. */
  onRowClick?: (row: TData) => void
  /** Defaults to every row when `onRowClick` is set. */
  isRowClickable?: (row: TData) => boolean
  children?: ReactNode
}

/**
 * The list chrome with a single DataTable inside. The toolbar Add is deliberately absent —
 * two identical buttons on a phone is noise, not affordance.
 */
export const ResourceListPage = <TData,>({
  data,
  columns,
  configuration,
  sortableColumnIds,
  isLoading = false,
  isFetching = false,
  showTable = true,
  onRowClick,
  isRowClickable,
  ...shell
}: IResourceListPageProps<TData>) => {
  const tableColumns = useMemo(() => {
    if (!sortableColumnIds?.length) return columns

    const sortable = new Set(sortableColumnIds)

    return columns.map(column => {
      const id =
        column.id ??
        ('accessorKey' in column ? String(column.accessorKey) : undefined)

      return id && sortable.has(id)
        ? { ...column, enableSorting: true }
        : column
    })
  }, [columns, sortableColumnIds])

  return (
    <ResourceListShell
      {...shell}
      isLoading={isLoading}
      isRetrying={Boolean(shell.loadError) && isFetching}
      showContent={showTable}
      content={
        <DataTable
          data={data}
          columns={tableColumns}
          configuration={configuration}
          filterMode={FilterModeEnum.SERVER}
          isLoading={isLoading}
          isFetching={isFetching}
          onRowClick={onRowClick}
          isRowClickable={isRowClickable}
        />
      }
    />
  )
}
