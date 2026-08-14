import { Badge, type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import { StatusBadge } from '@/components/StatusBadge'
import {
  PhoneCell,
  PrimarySecondaryCell,
  RowActions,
  ScheduleCell
} from '@/components/table-cells'

import { BRANCHES_COPY } from '../../constants'
import type { IBranch } from '../../types'

interface IUseBranchColumnsOptions {
  onEdit: (branch: IBranch) => void
  onDeactivate: (branch: IBranch) => void
}

export const useBranchColumns = ({
  onEdit,
  onDeactivate
}: IUseBranchColumnsOptions): TColumnDef<IBranch>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: BRANCHES_COPY.columns.name,
        cell: ({ row }) => {
          const branch = row.original

          return (
            <PrimarySecondaryCell
              primary={
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span>{branch.name}</span>
                  {branch.isPrimary ? (
                    <Badge variant="outline">{BRANCHES_COPY.primaryBadge}</Badge>
                  ) : null}
                </span>
              }
              secondary={branch.address ?? BRANCHES_COPY.noAddress}
            />
          )
        }
      },
      {
        id: 'phone',
        header: BRANCHES_COPY.columns.phone,
        cell: ({ row }) => (
          <PhoneCell
            phoneE164={row.original.phone}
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
        cell: ({ row }) => <StatusBadge isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: BRANCHES_COPY.columns.actions,
        enableHiding: false,
        cell: ({ row }) => {
          const branch = row.original

          return (
            <RowActions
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
    [onDeactivate, onEdit]
  )
}
