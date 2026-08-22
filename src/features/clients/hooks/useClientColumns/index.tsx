import { type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import {
  IdentityCell,
  InitialsAvatar,
  MutedTextCell,
  PhoneCell,
  RowActions
} from '@/components/table-cells'
import type { CountryCode } from 'libphonenumber-js'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import { CLIENTS_COPY } from '../../constants'
import type { IClient } from '../../types'

interface IUseClientColumnsOptions {
  onEdit: (client: IClient) => void
  businessCountry?: CountryCode
}

export const useClientColumns = ({
  onEdit,
  businessCountry
}: IUseClientColumnsOptions): TColumnDef<IClient>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: CLIENTS_COPY.columns.name,
        meta: { pinned: 'left' },
        minSize: 220,
        cell: ({ row }) => {
          const href = resolveRoutePath(AppRoutesEnum.CLIENT_DETAIL, {
            clientId: row.original.id
          })

          return (
            <IdentityCell
              leading={<InitialsAvatar name={row.original.name} />}
              primary={
                <Link to={href} className="hover:underline">
                  {row.original.name}
                </Link>
              }
            />
          )
        }
      },
      {
        id: 'phoneE164',
        accessorKey: 'phoneE164',
        header: CLIENTS_COPY.columns.phone,
        cell: ({ row }) => (
          <PhoneCell
            phoneE164={row.original.phoneE164}
            businessCountry={businessCountry}
          />
        )
      },
      {
        /**
         * Notes used to sit under the name, where a long one pushed every row taller and
         * still got truncated. As a column it stays scannable and costs no height.
         */
        id: 'notes',
        header: CLIENTS_COPY.columns.notes,
        cell: ({ row }) => (
          <MutedTextCell>{row.original.notes?.trim()}</MutedTextCell>
        )
      },
      {
        id: 'actions',
        header: () => (
          <span className="sr-only">{CLIENTS_COPY.columns.actions}</span>
        ),
        enableHiding: false,
        meta: { align: 'right', headerLabel: CLIENTS_COPY.columns.actions },
        cell: ({ row }) => (
          <RowActions
            menuLabel={CLIENTS_COPY.actionsMenu}
            editLabel={CLIENTS_COPY.edit}
            onEdit={() => onEdit(row.original)}
          />
        )
      }
    ],
    [onEdit, businessCountry]
  )
}
