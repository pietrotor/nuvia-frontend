import { type TColumnDef } from 'design-system-eduno'
import { useMemo } from 'react'

import {
  CountCell,
  DepositCell,
  DurationCell,
  IdentityCell,
  MoneyCell,
  RowActions,
  StatusCell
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
        meta: { pinned: 'left' },
        minSize: 220,
        cell: ({ row }) => (
          <IdentityCell
            primary={row.original.name}
            onOpen={() => onEdit(row.original)}
          />
        )
      },
      {
        /** Out of the name's subtitle: duration is the attribute clients compare. */
        id: 'duration',
        header: SERVICES_COPY.columns.duration,
        meta: { numeric: true },
        cell: ({ row }) => (
          <DurationCell minutes={row.original.durationMinutes} />
        )
      },
      {
        id: 'price',
        header: SERVICES_COPY.columns.price,
        meta: { numeric: true },
        cell: ({ row }) => <MoneyCell price={row.original.price} />
      },
      {
        id: 'deposit',
        header: SERVICES_COPY.columns.deposit,
        meta: { align: 'right' },
        cell: ({ row }) => (
          <DepositCell
            requiresDeposit={row.original.requiresDeposit}
            label={depositLabel(row.original)}
          />
        )
      },
      {
        id: 'team',
        header: SERVICES_COPY.columns.team,
        meta: { numeric: true },
        cell: ({ row }) => (
          <CountCell count={row.original.professionalIds.length} />
        )
      },
      {
        id: 'status',
        header: SERVICES_COPY.columns.status,
        cell: ({ row }) => <StatusCell isActive={row.original.isActive} />
      },
      {
        id: 'actions',
        header: () => (
          <span className="sr-only">{SERVICES_COPY.columns.actions}</span>
        ),
        enableHiding: false,
        meta: { align: 'right', headerLabel: SERVICES_COPY.columns.actions },
        cell: ({ row }) => {
          const service = row.original

          return (
            <RowActions
              menuLabel={SERVICES_COPY.actionsMenu}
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
