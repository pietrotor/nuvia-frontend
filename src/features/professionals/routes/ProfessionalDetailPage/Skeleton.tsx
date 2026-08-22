import { DetailSection } from '@/components/DetailSection'
import { SkeletonLine, SkeletonTabsList } from '@/components/skeletons'
import { WeeklyScheduleSkeleton } from '@/components/WeeklySchedule/Skeleton'
import { AppointmentActivitySectionSkeleton } from '@/features/appointments/components/AppointmentActivitySection/Skeleton'

import { PROFESSIONALS_COPY } from '../../constants'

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

/**
 * The body of the ficha while the professional loads. The `DetailHeader` renders outside
 * the loading branch, so what stands in is the tab bar and what the first tab opens on —
 * in the same order the real thing lands in, activity first on a phone.
 */
export const ProfessionalDetailSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <SkeletonTabsList widths={['w-16', 'w-12', 'w-20', 'w-16', 'w-14']} />
    </div>

    <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,44rem)] lg:gap-12">
      <div className="min-w-0 lg:order-2">
        <AppointmentActivitySectionSkeleton />
      </div>

      <div className="flex flex-col gap-8 lg:order-1">
        <DetailSection title={PROFESSIONALS_COPY.detail.week}>
          <WeeklyScheduleSkeleton />
        </DetailSection>
      </div>
    </div>
  </div>
)
