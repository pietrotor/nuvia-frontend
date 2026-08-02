import { IProperty } from '@/features/properties/types'

export interface IUsePropertiesColumnsProps {
  onUpdate?: (property: IProperty) => void
  onDelete?: (property: IProperty) => void
}
