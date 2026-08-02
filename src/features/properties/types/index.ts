export enum PropertyTypeEnum {
  RESIDENTIAL_BUILDING = 'RESIDENTIAL_BUILDING',
  MIXED_USE_BUILDING = 'MIXED_USE_BUILDING',
  COMMERCIAL_BUILDING = 'COMMERCIAL_BUILDING',
  HOUSE = 'HOUSE',
  RESIDENTIAL_COMPLEX = 'RESIDENTIAL_COMPLEX',
  GATED_COMMUNITY = 'GATED_COMMUNITY',
  COMMERCIAL_GALLERY = 'COMMERCIAL_GALLERY',
  WAREHOUSE_COMPLEX = 'WAREHOUSE_COMPLEX',
  LAND = 'LAND',
  LOT = 'LOT'
}

export enum PropertyStatus {
  AVAILABLE = 'AVAILABLE', // Libre/Disponible
  OCCUPIED = 'OCCUPIED', // Ocupado
  MAINTENANCE = 'MAINTENANCE', // En mantenimiento
  RESERVED = 'RESERVED', // Reservado
  INACTIVE = 'INACTIVE', // Inactivo/No disponible
  UNDER_RENOVATION = 'UNDER_RENOVATION' // En renovación
}

export interface IPropertyImage {
  id: string
  propertyId: string
  organizationId: string
  url: string
  key: string
  filename: string
  mimeType: string
  sizeBytes: number
  width: number
  height: number
  displayOrder: number
  isPrimary: boolean
  uploadedBy: string
  createdAt: string
  updatedAt: string
}

export interface IProperty {
  id: string
  organizationId: string
  name: string
  description: string
  city: string
  country: string
  address: string
  latitude: number
  longitude: number
  type: PropertyTypeEnum
  isActive: boolean
  deleted: boolean
  createdAt: string
  updatedAt: string
  images?: IPropertyImage[]
}
