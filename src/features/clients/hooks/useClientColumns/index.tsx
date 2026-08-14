import { type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import {
  InitialsAvatar,
  PhoneCell,
  PrimarySecondaryCell,
  RowActions
} from '@/components/table-cells'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import { CLIENTS_COPY } from '../../constants'
import type { IClient } from '../../types'

interface IUseClientColumnsOptions {
  onEdit: (client: IClient) => void
}

export const useClientColumns = ({
  onEdit
}: IUseClientColumnsOptions): TColumnDef<IClient>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: CLIENTS_COPY.columns.name,
        cell: ({ row }) => {
          const notes = row.original.notes?.trim()
          const href = resolveRoutePath(AppRoutesEnum.CLIENT_DETAIL, {
            clientId: row.original.id
          })

          return (
            <PrimarySecondaryCell
              leading={<InitialsAvatar name={row.original.name} />}
              primary={
                <Link
                  to={href}
                  className="font-medium text-foreground hover:underline"
                >
                  {row.original.name}
                </Link>
              }
              secondary={notes || undefined}
            />
          )
        }
      },
      {
        id: 'phoneE164',
        accessorKey: 'phoneE164',
        header: CLIENTS_COPY.columns.phone,
        cell: ({ row }) => <PhoneCell phoneE164={row.original.phoneE164} />
      },
      {
        id: 'actions',
        header: CLIENTS_COPY.columns.actions,
        enableHiding: false,
        cell: ({ row }) => (
          <RowActions
            editLabel={CLIENTS_COPY.edit}
            onEdit={() => onEdit(row.original)}
          />
        )
      }
    ],
    [onEdit]
  )
}
