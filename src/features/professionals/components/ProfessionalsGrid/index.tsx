import { EmptyState, Skeleton } from 'design-system-eduno'

import type { IBranchProfessional } from '@/features/branches'
import type { TWeekday } from '@/types/schedule.types'

import { PROFESSIONALS_COPY } from '../../constants'
import { ProfessionalCard } from '../ProfessionalCard'

/**
 * Two on a tablet, three only on a very wide desk: with a 96px photo, a third column
 * before that starts eating the name.
 */
const GRID = 'grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3'

const SKELETON_CARDS = 3

interface IProfessionalsGridProps {
  professionals: IBranchProfessional[]
  serviceNamesByProfessionalId: Map<string, string[]>
  today: TWeekday
  isLoading?: boolean
  onEdit: (professional: IBranchProfessional) => void
  onDeactivate: (professional: IBranchProfessional) => void
}

export const ProfessionalsGrid = ({
  professionals,
  serviceNamesByProfessionalId,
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
          <Skeleton key={index} className="h-72 w-full rounded-lg" />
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
            today={today}
            onEdit={() => onEdit(professional)}
            onDeactivate={() => onDeactivate(professional)}
          />
        </li>
      ))}
    </ul>
  )
}
