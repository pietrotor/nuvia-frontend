import { IDataTableSearch, ToolBarPositionEnum } from 'design-system-eduno'

export type SortOrder = 'asc' | 'desc'

export type ColumnId = string | number
export type ColumnValueType = string | number | boolean | Date | null
export interface TableSortBy {
  id: ColumnId | null
  order: SortOrder | null
}

/** Envelope returned by unbounded list endpoints (`limit` / `offset`). */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  limit: number
  offset: number
}

export interface TDataTablePaginatedProps<T> {
  data: T[]
  total: number
  isLoading: boolean
  isFetching: boolean
  search: IDataTableSearch
  toolbar?: React.ReactNode
  toolbarPosition?: ToolBarPositionEnum
}
