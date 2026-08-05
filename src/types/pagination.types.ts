import { IDataTableSearch, ToolBarPositionEnum } from 'design-system-eduno'

export type SortOrder = 'asc' | 'desc'

export type ColumnId = string | number
export type ColumnValueType = string | number | boolean | Date | null
export interface TableSortBy {
  id: ColumnId | null
  order: SortOrder | null
}

export interface PaginatedMetaData {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface PaginatedResponse<T> extends PaginatedMetaData {
  data: T[]
}

export interface TDataTablePaginatedProps<T> extends PaginatedMetaData {
  data: T[]
  isLoading: boolean
  isFetching: boolean
  search: IDataTableSearch
  toolbar?: React.ReactNode
  toolbarPosition?: ToolBarPositionEnum
}
