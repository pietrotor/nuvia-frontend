import { DetailPanelSkeleton } from '@/components/DetailPanel/Skeleton'
import { KeyFactsCardSkeleton } from '@/components/KeyFactsCard/Skeleton'

import { CLIENT_DETAIL_GRID } from './constants'

export const ClientAppointmentsSkeleton = () => (
  <>
    <DetailPanelSkeleton rows={1} />
    <DetailPanelSkeleton rows={3} />
  </>
)

/**
 * The ficha while it loads: the same cards in the same grid, so nothing jumps when the
 * data arrives. The `DetailHeader` renders outside the loading branch.
 */
export const ClientDetailSkeleton = () => (
  <div className={CLIENT_DETAIL_GRID.page}>
    <KeyFactsCardSkeleton />
    <div className={CLIENT_DETAIL_GRID.columns}>
      <div className={CLIENT_DETAIL_GRID.column}>
        <ClientAppointmentsSkeleton />
      </div>
      <div className={CLIENT_DETAIL_GRID.column}>
        <DetailPanelSkeleton rows={4} />
      </div>
    </div>
  </div>
)
