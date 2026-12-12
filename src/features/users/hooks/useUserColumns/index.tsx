import { Badge, type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import {
  IdentityCell,
  InitialsAvatar,
  MutedTextCell,
  PhoneCell,
  RowActions,
  StatusCell
} from '@/components/table-cells'
import type { CountryCode } from 'libphonenumber-js'

import { USER_ROLE_LABELS, USERS_COPY } from '../../constants'
import type { ITenantUser, TTenantUserRole } from '../../types'

interface IUseUserColumnsOptions {
  currentUserId: string | undefined
  onEdit: (user: ITenantUser) => void
  onDeactivate: (user: ITenantUser) => void
  businessCountry?: CountryCode
}

export const useUserColumns = ({
  currentUserId,
  onEdit,
  onDeactivate,
  businessCountry
}: IUseUserColumnsOptions): TColumnDef<ITenantUser>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: USERS_COPY.columns.name,
        meta: { pinned: 'left' },
        minSize: 200,
        cell: ({ row }) => {
          const user = row.original

          return (
            <IdentityCell
              leading={<InitialsAvatar name={user.name} />}
              primary={user.name}
              onOpen={user.isActive ? () => onEdit(user) : undefined}
            />
          )
        }
      },
      {
        /** Email was the name's subtitle; as a column it is searchable by eye. */
        id: 'email',
        header: USERS_COPY.columns.email,
        cell: ({ row }) => <MutedTextCell>{row.original.email}</MutedTextCell>
      },
      {
        id: 'phone',
        header: USERS_COPY.columns.phone,
        cell: ({ row }) => (
          <PhoneCell
            phoneE164={row.original.phone}
            businessCountry={businessCountry}
            emptyLabel={USERS_COPY.noPhone}
          />
        )
      },
      {
        id: 'role',
        header: USERS_COPY.columns.role,
        cell: ({ row }) => (
          <Badge variant="outline">
            {USER_ROLE_LABELS[row.original.role as TTenantUserRole] ??
              row.original.role}
          </Badge>
        )
      },
      {
        id: 'status',
        header: USERS_COPY.columns.status,
        cell: ({ row }) => <StatusCell isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: () => (
          <span className="sr-only">{USERS_COPY.columns.actions}</span>
        ),
        enableHiding: false,
        meta: { align: 'right', headerLabel: USERS_COPY.columns.actions },
        cell: ({ row }) => {
          const user = row.original
          const isSelf = user.id === currentUserId

          return (
            <RowActions
              menuLabel={USERS_COPY.actionsMenu}
              editLabel={USERS_COPY.edit}
              onEdit={() => onEdit(user)}
              editDisabled={!user.isActive}
              deactivateLabel={USERS_COPY.deactivate}
              onDeactivate={() => onDeactivate(user)}
              canDeactivate={user.isActive && !isSelf}
            />
          )
        }
      }
    ],
    [currentUserId, onDeactivate, onEdit, businessCountry]
  )
}