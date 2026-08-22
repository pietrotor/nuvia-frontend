import type { CountryCode } from 'libphonenumber-js'
import type { IDataTableConfiguration } from 'design-system-eduno'
import { useMemo } from 'react'

import { usePagination } from '@/hooks/usePagination'
import { matchesResourceSearch } from '@/utils/phone'

type TSortAccessor<T> = (row: T) => string | number | boolean | null | undefined

interface IUseResourceTableOptions<T> {
  data: T[] | undefined
  /** Fields joined and lowercased for the search box. */
  searchFields: Array<(row: T) => string | null | undefined>
  /** Map of DataTable column id → value used for sorting. */
  sortAccessors?: Record<string, TSortAccessor<T>>
  searchLabel?: string
  /** Enables phone-aware matching for all search fields. */
  phoneCountry?: CountryCode
}

interface IUseResourceTableResult<T> {
  rows: T[]
  total: number
  configuration: IDataTableConfiguration
  query: string
  /** Columns the table can sort, derived from the accessors given here. */
  sortableColumnIds: string[]
}

/**
 * Client-side pagination for bounded catalogues (services, professionals, branches,
 * users). The DataTable always runs in SERVER filter mode because its CLIENT mode
 * hardcodes a search on a column named `email`.
 */
export const useResourceTable = <T>({
  data,
  searchFields,
  sortAccessors = {},
  searchLabel = 'Buscar',
  phoneCountry
}: IUseResourceTableOptions<T>): IUseResourceTableResult<T> => {
  const { values, filters } = usePagination()

  const filtered = useMemo(() => {
    const source = data ?? []
    const term = values.querySearch.trim()

    if (!term) return source

    return source.filter(row =>
      matchesResourceSearch(
        searchFields.map(field => field(row)),
        term,
        phoneCountry
      )
    )
  }, [data, phoneCountry, searchFields, values.querySearch])

  const sorted = useMemo(() => {
    const sortId = values.sortBy?.id
    const order = values.sortBy?.order
    if (!sortId || !order) return filtered

    const accessor = sortAccessors[String(sortId)]
    if (!accessor) return filtered

    const direction = order === 'desc' ? -1 : 1

    return [...filtered].sort((left, right) => {
      const a = accessor(left)
      const b = accessor(right)

      if (a == null && b == null) return 0
      if (a == null) return 1
      if (b == null) return -1
      if (a < b) return -1 * direction
      if (a > b) return 1 * direction
      return 0
    })
  }, [filtered, sortAccessors, values.sortBy?.id, values.sortBy?.order])

  const rows = useMemo(
    () => sorted.slice(values.offset, values.offset + values.rowsPerPage),
    [sorted, values.offset, values.rowsPerPage]
  )

  const configuration: IDataTableConfiguration = {
    searchLabel,
    search: {
      query: values.query,
      onSearch: filters.onChangeQuery,
      onClearSearch: () => filters.onChangeQuery('')
    },
    sorting: {
      value:
        values.sortBy?.id && values.sortBy.order
          ? {
              id: String(values.sortBy.id),
              desc: values.sortBy.order === 'desc'
            }
          : null,
      onChange: sort => {
        filters.onSortBy(
          sort
            ? { id: sort.id, order: sort.desc ? 'desc' : 'asc' }
            : { id: null, order: null }
        )
        filters.onChangePage(1)
      }
    },
    pagination: {
      currentPage: values.currentPage,
      rowsPerPage: values.rowsPerPage,
      total: sorted.length,
      onChangePage: filters.onChangePage,
      onChangeRows: filters.onChangeRows
    }
  }

  return {
    rows,
    total: sorted.length,
    configuration,
    query: values.querySearch,
    sortableColumnIds: Object.keys(sortAccessors)
  }
}
