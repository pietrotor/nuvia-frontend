import { type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import { StatusBadge } from '@/components/StatusBadge'
import {
  CountCell,
  DepositBadge,
  DurationCell,
  MoneyCell,
  PrimarySecondaryCell,
  RowActions
} from '@/components/table-cells'
import { formatMoney } from '@/utils/formatMoney'

import { SERVICES_COPY } from '../../constants'
import type { IService } from '../../types'

interface IUseServiceColumnsOptions {
  onEdit: (service: IService) => void
  onDeactivate: (service: IService) => void
}

const depositLabel = (service: IService): string => {
  if (!service.requiresDeposit) return SERVICES_COPY.noDeposit
  if (service.depositPercent != null) {
    return SERVICES_COPY.depositPercent(service.depositPercent)
  }
  if (service.depositAmount) {
    return SERVICES_COPY.depositAmount(formatMoney(service.depositAmount))
  }
  return SERVICES_COPY.noDeposit
}

export const useServiceColumns = ({
  onEdit,
  onDeactivate
}: IUseServiceColumnsOptions): TColumnDef<IService>[] => {
  return useMemo(
    () => [
      {
        id: 'name',
        accessorKey: 'name',
        header: SERVICES_COPY.columns.name,
        cell: ({ row }) => (
          <PrimarySecondaryCell
            primary={row.original.name}
            secondary={<DurationCell minutes={row.original.durationMinutes} />}
          />
        )
      },
      {
        id: 'price',
        header: SERVICES_COPY.columns.price,
        cell: ({ row }) => <MoneyCell price={row.original.price} />
      },
      {
        id: 'deposit',
        header: SERVICES_COPY.columns.deposit,
        cell: ({ row }) => (
          <DepositBadge
            requiresDeposit={row.original.requiresDeposit}
            label={depositLabel(row.original)}
          />
        )
      },
      {
        id: 'team',
        header: SERVICES_COPY.columns.team,
        cell: ({ row }) => (
          <CountCell
            count={row.original.professionalIds.length}
            singular="profesional"
            plural="profesionales"
          />
        )
      },
      {
        id: 'status',
        header: SERVICES_COPY.columns.status,
        cell: ({ row }) => <StatusBadge isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: SERVICES_COPY.columns.actions,
        enableHiding: false,
        cell: ({ row }) => {
          const service = row.original

          return (
            <RowActions
              editLabel={SERVICES_COPY.edit}
              onEdit={() => onEdit(service)}
              deactivateLabel={SERVICES_COPY.deactivate}
              onDeactivate={() => onDeactivate(service)}
              canDeactivate={service.isActive}
            />
          )
        }
      }
    ],
    [onDeactivate, onEdit]
  )
}
