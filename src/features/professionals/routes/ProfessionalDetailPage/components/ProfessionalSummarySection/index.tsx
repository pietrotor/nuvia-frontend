import { DetailSection } from '@/components/DetailSection'
import { WeeklySchedule } from '@/components/WeeklySchedule'
import { WeeklyScheduleSkeleton } from '@/components/WeeklySchedule/Skeleton'
import {
  AppointmentActivitySection,
  AppointmentHistorySummary
} from '@/features/appointments/components'
import { splitAppointmentHistory } from '@/features/appointments/utils/splitAppointmentHistory'

import { PROFESSIONALS_COPY } from '../../../../constants'
import type { IProfessionalSummarySectionProps } from './types'

/**
 * What the ficha is opened for on an ordinary day: what is still coming, and the shape of
 * the week behind it. On a phone the columns stack, so the activity is first in the DOM and
 * only moves aside from `lg` up — the next appointment beats the fixed data of the week.
 */
export const ProfessionalSummarySection = ({
  weeklyHours,
  isScheduleLoading,
  appointments,
  counts,
  timeZone,
  isLoading,
  onSelectAppointment
}: IProfessionalSummarySectionProps) => {
  const { upcoming } = splitAppointmentHistory(appointments, timeZone)
  // With nothing closed yet the summary is three zeros, which says less than no section.
  const hasClosedHistory =
    counts.attended + counts.noShow + counts.cancelled > 0

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,44rem)] lg:gap-12">
      {/* First in the DOM so the phone — where the columns stack — reads and focuses in the
          order it paints. From `lg` up the week takes the narrow column on the left. */}
      <div className="min-w-0 lg:order-2">
        <AppointmentActivitySection
          appointments={upcoming}
          timeZone={timeZone}
          perspective="professional"
          isLoading={isLoading}
          emptyTitle={PROFESSIONALS_COPY.detail.noUpcomingTitle}
          emptyDescription={PROFESSIONALS_COPY.detail.noUpcomingDescription}
          onSelect={onSelectAppointment}
        />
      </div>

      <div className="flex flex-col gap-8 lg:order-1">
        <DetailSection title={PROFESSIONALS_COPY.detail.week}>
          {isScheduleLoading ? (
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

        {isLoading || hasClosedHistory ? (
          <DetailSection title={PROFESSIONALS_COPY.detail.record}>
            <AppointmentHistorySummary counts={counts} isLoading={isLoading} />
          </DetailSection>
        ) : null}
      </div>
    </div>
  )
}
