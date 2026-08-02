import { useMemo } from 'react'
import {
  ArrowUpDown,
  Button,
  DeleteIcon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  MoreHorizontal,
  Pencil
} from 'design-system-eduno'
import type { ColumnDef } from 'design-system-eduno'

import { IProperty, PropertyTypeEnum } from '@/features/properties/types'
import { IUsePropertiesColumnsProps } from './types'

const propertyTypeLabels: Record<PropertyTypeEnum, string> = {
  [PropertyTypeEnum.RESIDENTIAL_BUILDING]: 'Edificio Residencial',
  [PropertyTypeEnum.MIXED_USE_BUILDING]: 'Edificio Mixto',
  [PropertyTypeEnum.COMMERCIAL_BUILDING]: 'Edificio Comercial',
  [PropertyTypeEnum.HOUSE]: 'Casa',
  [PropertyTypeEnum.RESIDENTIAL_COMPLEX]: 'Complejo Residencial',
  [PropertyTypeEnum.GATED_COMMUNITY]: 'Comunidad Cerrada',
  [PropertyTypeEnum.COMMERCIAL_GALLERY]: 'Galería Comercial',
  [PropertyTypeEnum.WAREHOUSE_COMPLEX]: 'Complejo de Bodegas',
  [PropertyTypeEnum.LAND]: 'Terreno',
  [PropertyTypeEnum.LOT]: 'Lote'
}

export const usePropertiesColumns = ({
  onUpdate,
  onDelete
}: IUsePropertiesColumnsProps) => {
  const columns = useMemo<ColumnDef<IProperty>[]>(
    () => [
      {
        accessorKey: 'images',
        header: 'Imagen',
        cell: ({ row }) => {
          const images = row.original.images
          const primaryImage = images?.find(img => img.isPrimary) || images?.[0]

          return primaryImage ? (
            <img
              src={primaryImage.url}
              alt={row.getValue('name')}
              className="h-12 w-12 rounded-md object-cover"
            />
          ) : (
            <div className="h-12 w-12 rounded-md bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-xs">Sin imagen</span>
            </div>
          )
        }
      },
      {
        accessorKey: 'name',
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === 'asc')
              }
            >
              Nombre
              <ArrowUpDown />
            </Button>
          )
        },
        cell: ({ row }) => (
          <div className="font-medium">{row.getValue('name')}</div>
        ),
        meta: {
          headerLabel: 'Nombre'
        }
      },
      {
        accessorKey: 'type',
        header: 'Tipo',
        cell: ({ row }) => {
          const type = row.getValue('type') as PropertyTypeEnum
          return (
            <div className="capitalize">{propertyTypeLabels[type] || type}</div>
          )
        }
      },
      {
        accessorKey: 'address',
        header: 'Dirección',
        cell: ({ row }) => <div>{row.getValue('address')}</div>
      },
      {
        accessorKey: 'city',
        header: 'Ciudad',
        cell: ({ row }) => <div>{row.getValue('city')}</div>
      },
      {
        accessorKey: 'country',
        header: 'País',
        cell: ({ row }) => <div>{row.getValue('country')}</div>
      },
      {
        accessorKey: 'isActive',
        header: 'Estado',
        cell: ({ row }) => {
          const isActive = row.getValue('isActive') as boolean
          return (
            <div
              className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                isActive
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {isActive ? 'Activo' : 'Inactivo'}
            </div>
          )
        }
      },
      {
        id: 'actions',
        enableHiding: false,
        cell: ({ row }) => {
          const property = row.original

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Abrir menú</span>
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={() => navigator.clipboard.writeText(property.id)}
                >
                  Copiar ID
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {onUpdate && (
                  <DropdownMenuItem onClick={() => onUpdate(property)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    onClick={() => onDelete(property)}
                    className="text-red-600"
                  >
                    <DeleteIcon className="mr-2 h-4 w-4" />
                    Eliminar
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )
        }
      }
    ],
    [onUpdate, onDelete]
  )

  return columns
}
