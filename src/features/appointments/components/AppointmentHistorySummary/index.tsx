import { SkeletonLine } from '@/components/skeletons'
import { cn } from '@/utils/cn'

import { APPOINTMENT_HISTORY_COPY } from '../../constants'
import type { IAppointmentHistoryCounts } from '../../utils/summarizeAppointmentHistory'

interface IAppointmentHistorySummaryProps {
  counts: IAppointmentHistoryCounts
  /** Shown only once the same service was booked more than once. */
  favoriteService?: string | null
  isLoading?: boolean
}

/**
 * The record, in one hero figure plus metadata. Four equally sized counters read as four
 * equally important facts, and they are not: visits are the number worth seeing from
 * across the desk, and a plantón only earns colour once there is one.
 */
export const AppointmentHistorySummary = ({
  counts,
  favoriteService,
  isLoading = false
}: IAppointmentHistorySummaryProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-2" aria-busy="true">
        <div className="flex items-baseline gap-2" aria-hidden>
          <SkeletonLine className="h-6 w-10" />
          <SkeletonLine className="w-24" />
        </div>
        <div className="flex items-center gap-2" aria-hidden>
          <SkeletonLine className="w-20" delayMs={90} />
          <SkeletonLine className="w-24" delayMs={90} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
          {counts.attended}
        </span>
        <span className="text-sm text-muted-foreground">
          {counts.attended === 1
            ? APPOINTMENT_HISTORY_COPY.attendedOne
            : APPOINTMENT_HISTORY_COPY.attendedMany}
        </span>
      </p>

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span
          className={cn(
            counts.noShow > 0 && 'font-medium text-destructive'
          )}
        >
          <span className="tabular-nums">{counts.noShow}</span>{' '}
          {counts.noShow === 1
            ? APPOINTMENT_HISTORY_COPY.noShowOne
            : APPOINTMENT_HISTORY_COPY.noShowMany}
        </span>
        <span aria-hidden className="text-muted-foreground/40">
          ·
        </span>
        <span>
          <span className="tabular-nums">{counts.cancelled}</span>{' '}
          {counts.cancelled === 1
            ? APPOINTMENT_HISTORY_COPY.cancelledOne
            : APPOINTMENT_HISTORY_COPY.cancelledMany}
        </span>
      </p>

      {favoriteService ? (
        <p className="mt-1 text-xs text-muted-foreground">
          {APPOINTMENT_HISTORY_COPY.favoriteService}{' '}
          <span className="font-medium text-foreground">{favoriteService}</span>
        </p>
      ) : null}
    </div>
  )
}
