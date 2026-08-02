import { PropertyStatus } from '../types'

export const statusOptions = [
  { label: 'Disponible', value: PropertyStatus.AVAILABLE },
  { label: 'Ocupado', value: PropertyStatus.OCCUPIED },
  { label: 'En Mantenimiento', value: PropertyStatus.MAINTENANCE },
  { label: 'Reservado', value: PropertyStatus.RESERVED },
  { label: 'Inactivo', value: PropertyStatus.INACTIVE },
  { label: 'En Renovación', value: PropertyStatus.UNDER_RENOVATION }
]
