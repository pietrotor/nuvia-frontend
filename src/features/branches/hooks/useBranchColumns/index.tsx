import { Badge, type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import {
  IdentityCell,
  MutedTextCell,
  PhoneCell,
  RowActions,
  ScheduleCell,
  StatusCell
} from '@/components/table-cells'
import type { CountryCode } from 'libphonenumber-js'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import { BRANCHES_COPY } from '../../constants'
import type { IBranch } from '../../types'

interface IUseBranchColumnsOptions {
  onEdit: (branch: IBranch) => void
  onDeactivate: (branch: IBranch) => void
  businessCountry?: CountryCode
}

export const useBranchColumns = ({
  onEdit,
  onDeactivate,
  businessCountry
}: IUseBranchColumnsOptions): TColumnDef<IBranch>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: BRANCHES_COPY.columns.name,
        meta: { pinned: 'left' },
        minSize: 200,
        cell: ({ row }) => {
          const branch = row.original
          const href = resolveRoutePath(AppRoutesEnum.BRANCH_DETAIL, {
            branchId: branch.id
          })

          return (
            <IdentityCell
              href={href}
              primary={
                <span className="inline-flex items-center gap-2">
                  <span className="truncate">{branch.name}</span>
                  {branch.isPrimary ? (
                    <Badge variant="outline">{BRANCHES_COPY.primaryBadge}</Badge>
                  ) : null}
                </span>
              }
            />
          )
        }
      },
      {
        /** The address was the name's subtitle; it is an attribute, so it is a column. */
        id: 'address',
        header: BRANCHES_COPY.columns.address,
        cell: ({ row }) => (
          <MutedTextCell emptyLabel={BRANCHES_COPY.noAddress}>
            {row.original.address}
          </MutedTextCell>
        )
      },
      {
        id: 'phone',
        header: BRANCHES_COPY.columns.phone,
        cell: ({ row }) => (
          <PhoneCell
            phoneE164={row.original.phone}
            businessCountry={businessCountry}
            emptyLabel={BRANCHES_COPY.noPhone}
          />
        )
      },
      {
        id: 'weeklyHours',
        header: BRANCHES_COPY.columns.schedule,
        cell: ({ row }) => (
          <ScheduleCell weeklyHours={row.original.weeklyHours} />
        )
      },
      {
        id: 'status',
        header: BRANCHES_COPY.columns.status,
        cell: ({ row }) => <StatusCell isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: () => (
          <span className="sr-only">{BRANCHES_COPY.columns.actions}</span>
        ),
        enableHiding: false,
        meta: { align: 'right', headerLabel: BRANCHES_COPY.columns.actions },
        cell: ({ row }) => {
          const branch = row.original

          return (
            <RowActions
              menuLabel={BRANCHES_COPY.actionsMenu}
              editLabel={BRANCHES_COPY.edit}
              onEdit={() => onEdit(branch)}
              deactivateLabel={BRANCHES_COPY.deactivate}
              onDeactivate={() => onDeactivate(branch)}
              canDeactivate={branch.isActive}
            />
          )
        }
      }
    ],
    [onDeactivate, onEdit, businessCountry]
  )
}
