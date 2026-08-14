import { Badge, type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import { StatusBadge } from '@/components/StatusBadge'
import {
  InitialsAvatar,
  PhoneCell,
  PrimarySecondaryCell,
  RowActions
} from '@/components/table-cells'

import { USER_ROLE_LABELS, USERS_COPY } from '../../constants'
import type { ITenantUser, TTenantUserRole } from '../../types'

interface IUseUserColumnsOptions {
  currentUserId: string | undefined
  onEdit: (user: ITenantUser) => void
  onDeactivate: (user: ITenantUser) => void
}

export const useUserColumns = ({
  currentUserId,
  onEdit,
  onDeactivate
}: IUseUserColumnsOptions): TColumnDef<ITenantUser>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: USERS_COPY.columns.name,
        cell: ({ row }) => (
          <PrimarySecondaryCell
            leading={<InitialsAvatar name={row.original.name} />}
            primary={row.original.name}
            secondary={row.original.email}
          />
        )
      },
      {
        id: 'phone',
        header: USERS_COPY.columns.phone,
        cell: ({ row }) => (
          <PhoneCell
            phoneE164={row.original.phone}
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
        cell: ({ row }) => <StatusBadge isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: USERS_COPY.columns.actions,
        enableHiding: false,
        cell: ({ row }) => {
          const user = row.original
          const isSelf = user.id === currentUserId

          return (
            <RowActions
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
    [currentUserId, onDeactivate, onEdit]
  )
}
