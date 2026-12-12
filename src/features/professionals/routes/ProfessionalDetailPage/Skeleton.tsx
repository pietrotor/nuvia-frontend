import { DetailPanelSkeleton } from '@/components/DetailPanel/Skeleton'
import { KeyFactsCardSkeleton } from '@/components/KeyFactsCard/Skeleton'
import { SkeletonLine } from '@/components/skeletons'

import { PROFESSIONAL_DETAIL_GRID } from './constants'

interface IProfessionalServicesSkeletonProps {
  rows?: number
}

/** The divided list of services: name on the left, duration and price on the right. */
export const ProfessionalServicesSkeleton = ({
  rows = 3
}: IProfessionalServicesSkeletonProps) => (
  <ul className="flex flex-col divide-y divide-border" aria-hidden>
    {Array.from({ length: rows }).map((_, index) => (
      <li
        key={index}
        className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
      >
        <SkeletonLine className="h-3.5 w-32" delayMs={index * 90} />
        <span className="flex shrink-0 items-center gap-2">
          <SkeletonLine className="w-12" delayMs={index * 90} />
          <SkeletonLine className="w-14" delayMs={index * 90} />
        </span>
      </li>
    ))}
  </ul>
)

export const ProfessionalAppointmentsSkeleton = () => (
  <>
    <DetailPanelSkeleton rows={1} />
    <DetailPanelSkeleton rows={3} />
  </>
)

/**
 * The ficha while the professional loads: the tab row and the summary it opens on, in the
 * same grid, so nothing jumps when the data arrives. The `DetailHeader` renders outside.
 */
export const ProfessionalDetailSkeleton = () => (
  <div className={PROFESSIONAL_DETAIL_GRID.page} aria-hidden>
    <div className="flex gap-6 border-b border-border pb-3">
      <SkeletonLine className="h-4 w-20" />
      <SkeletonLine className="h-4 w-16" delayMs={90} />
    </div>
    <KeyFactsCardSkeleton />
    <div className={PROFESSIONAL_DETAIL_GRID.columns}>
      <div className={PROFESSIONAL_DETAIL_GRID.column}>
        <ProfessionalAppointmentsSkeleton />
      </div>
      <div className={PROFESSIONAL_DETAIL_GRID.column}>
        <DetailPanelSkeleton rows={4} />
      </div>
    </div>
  </div>
)
