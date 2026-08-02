import { PropertyTypeEnum } from '../types'

export enum PropertyCategoryEnum {
  RESIDENTIAL = 'RESIDENTIAL',
  COMMERCIAL = 'COMMERCIAL'
}

export interface IPropertyTypeOption {
  value: PropertyTypeEnum
  label: string
  category: PropertyCategoryEnum
  icon?: string
}

export const PROPERTY_TYPE_OPTIONS: IPropertyTypeOption[] = [
  {
    value: PropertyTypeEnum.RESIDENTIAL_BUILDING,
    label: 'Edificio Residencial',
    category: PropertyCategoryEnum.RESIDENTIAL
  },
  {
    value: PropertyTypeEnum.HOUSE,
    label: 'Casa',
    category: PropertyCategoryEnum.RESIDENTIAL
  },
  {
    value: PropertyTypeEnum.RESIDENTIAL_COMPLEX,
    label: 'Complejo Residencial',
    category: PropertyCategoryEnum.RESIDENTIAL
  },
  {
    value: PropertyTypeEnum.GATED_COMMUNITY,
    label: 'Comunidad Cerrada',
    category: PropertyCategoryEnum.RESIDENTIAL
  },
  {
    value: PropertyTypeEnum.MIXED_USE_BUILDING,
    label: 'Edificio Mixto',
    category: PropertyCategoryEnum.COMMERCIAL
  },
  {
    value: PropertyTypeEnum.COMMERCIAL_BUILDING,
    label: 'Edificio Comercial',
    category: PropertyCategoryEnum.COMMERCIAL
  },
  {
    value: PropertyTypeEnum.COMMERCIAL_GALLERY,
    label: 'Galería Comercial',
    category: PropertyCategoryEnum.COMMERCIAL
  },
  {
    value: PropertyTypeEnum.WAREHOUSE_COMPLEX,
    label: 'Complejo de Bodegas',
    category: PropertyCategoryEnum.COMMERCIAL
  },
  {
    value: PropertyTypeEnum.LAND,
    label: 'Terreno',
    category: PropertyCategoryEnum.COMMERCIAL
  },
  {
    value: PropertyTypeEnum.LOT,
    label: 'Lote',
    category: PropertyCategoryEnum.COMMERCIAL
  }
]

export const getPropertyTypesByCategory = (category: PropertyCategoryEnum) => {
  return PROPERTY_TYPE_OPTIONS.filter(option => option.category === category)
}

// For backwards compatibility with existing components
export const propertyTypeOptions = PROPERTY_TYPE_OPTIONS.map(option => ({
  label: option.label,
  value: option.value
}))
