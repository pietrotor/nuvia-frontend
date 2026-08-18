import { EmptyState } from 'design-system-eduno'

import { PROFESSIONALS_COPY } from '../../constants'
import { ProfessionalCard } from '../ProfessionalCard'
import { ProfessionalCardSkeleton } from '../ProfessionalCard/Skeleton'
import { GRID, SKELETON_CARDS } from './constants'
import type { IProfessionalsGridProps } from './types'

export const ProfessionalsGrid = ({
  professionals,
  serviceNamesByProfessionalId,
  appointmentsByProfessionalId,
  today,
  isLoading = false,
  onEdit,
  onDeactivate
}: IProfessionalsGridProps) => {
  if (isLoading) {
    return (
      <div className={GRID} aria-busy="true">
        <span className="sr-only">{PROFESSIONALS_COPY.card.loading}</span>
        {Array.from({ length: SKELETON_CARDS }).map((_, index) => (
          <ProfessionalCardSkeleton key={index} delayMs={index * 90} />
        ))}
      </div>
    )
  }

  if (professionals.length === 0) {
    return (
      <EmptyState
        title={PROFESSIONALS_COPY.card.noResultsTitle}
        description={PROFESSIONALS_COPY.card.noResultsDescription}
      />
    )
  }

  return (
    <ul className={GRID}>
      {professionals.map(professional => (
        <li key={professional.id}>
          <ProfessionalCard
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
            onEdit={() => onEdit(professional)}
            onDeactivate={() => onDeactivate(professional)}
          />
        </li>
      ))}
    </ul>
  )
}
