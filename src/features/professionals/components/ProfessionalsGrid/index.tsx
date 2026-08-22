import { EmptyState } from 'design-system-eduno'

import { cn } from '@/utils/cn'

import { PROFESSIONALS_COPY } from '../../constants'
import { ProfessionalRow } from '../ProfessionalRow'
import { ProfessionalRowSkeleton } from '../ProfessionalRow/Skeleton'
import {
  ROSTER,
  ROSTER_COLUMNS,
  ROSTER_COLUMNS_WITH_BRANCHES,
  ROSTER_ROW,
  SKELETON_CARDS
} from './constants'
import type { IProfessionalsGridProps } from './types'

export const ProfessionalsGrid = ({
  professionals,
  serviceNamesByProfessionalId,
  appointmentsByProfessionalId,
  today,
  selectedBranchId,
  showBranches,
  reactivatingProfessionalId = null,
  emptyTitle = PROFESSIONALS_COPY.card.noResultsTitle,
  emptyDescription = PROFESSIONALS_COPY.card.noResultsDescription,
  isLoading = false,
  onEdit,
  onDeactivate,
  onReactivate
}: IProfessionalsGridProps) => {
  const roster = cn(
    ROSTER,
    showBranches ? ROSTER_COLUMNS_WITH_BRANCHES : ROSTER_COLUMNS
  )

  if (isLoading) {
    return (
      <ul
        className={roster}
        aria-busy="true"
        aria-label={PROFESSIONALS_COPY.card.loading}
      >
        {Array.from({ length: SKELETON_CARDS }).map((_, index) => (
          <li key={index} className={ROSTER_ROW}>
            <ProfessionalRowSkeleton
              delayMs={index * 90}
              showBranches={showBranches}
            />
          </li>
        ))}
      </ul>
    )
  }

  if (professionals.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <ul className={roster}>
      {professionals.map(professional => (
        <li key={professional.id} className={ROSTER_ROW}>
          <ProfessionalRow
            professional={professional}
            serviceNames={
              serviceNamesByProfessionalId.get(professional.id) ?? []
            }
            appointmentsToday={
              appointmentsByProfessionalId
                ? (appointmentsByProfessionalId.get(professional.id) ?? 0)
                : null
            }
            today={today}
            selectedBranchId={selectedBranchId}
            showBranches={showBranches}
            isReactivating={reactivatingProfessionalId === professional.id}
            onEdit={() => onEdit(professional)}
            onDeactivate={() => onDeactivate(professional)}
            onReactivate={() => onReactivate(professional)}
          />
        </li>
      ))}
    </ul>
  )
}
