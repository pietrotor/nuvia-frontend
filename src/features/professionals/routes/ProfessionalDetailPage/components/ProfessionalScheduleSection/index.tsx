import { DetailSection } from '@/components/DetailSection'
import { WeeklySchedule } from '@/components/WeeklySchedule'
import { WeeklyScheduleSkeleton } from '@/components/WeeklySchedule/Skeleton'

import { ProfessionalServiceWindowsSection } from '../../../../components/ProfessionalServiceWindowsSection'
import { PROFESSIONALS_COPY } from '../../../../constants'
import type { IProfessionalScheduleSectionProps } from './types'

/**
 * Where her hours are configured. The week she works and the per-service exceptions answer
 * the same question, and both are edited, so they live together and out of the way of
 * whoever only opened the ficha to look.
 */
export const ProfessionalScheduleSection = ({
  branchId,
  professionalId,
  weeklyHours,
  isLoading
}: IProfessionalScheduleSectionProps) => (
  <div className="flex max-w-2xl flex-col gap-8">
    <DetailSection title={PROFESSIONALS_COPY.detail.schedule}>
      {isLoading ? (
        <WeeklyScheduleSkeleton />
      ) : weeklyHours ? (
        <WeeklySchedule
          weeklyHours={weeklyHours}
          closedLabel={PROFESSIONALS_COPY.detail.closed}
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          {PROFESSIONALS_COPY.detail.noAssignment}
        </p>
      )}
    </DetailSection>

    {branchId && weeklyHours ? (
      <ProfessionalServiceWindowsSection
        branchId={branchId}
        professionalId={professionalId}
        baselineHours={weeklyHours}
      />
    ) : null}
  </div>
)
