import { SkeletonTabsList } from '@/components/skeletons'
import { AppointmentActivitySectionSkeleton } from '@/features/appointments/components/AppointmentActivitySection/Skeleton'

/**
 * The ficha of a client while it loads. The `DetailHeader` renders outside the loading
 * branch, so what is missing is the tab bar and the summary underneath it — and the
 * summary opens on the appointments of the person, which is the shape the placeholder
 * takes.
 */
export const ClientDetailSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <SkeletonTabsList widths={['w-16', 'w-20', 'w-14', 'w-20']} />
    </div>

    <AppointmentActivitySectionSkeleton />
  </div>
)
