import { IProperty } from '@/features/properties/types'
import { TDataTablePaginatedProps } from '@/types'

export type TPropertiesTableProps = TDataTablePaginatedProps<IProperty> & {
  onUpdate?: (property: IProperty) => void
  onDelete?: (property: IProperty) => void
  onPageChange?: (page: number) => void
  onLimitChange?: (limit: number) => void
  onSearchChange?: (search: string) => void
}
