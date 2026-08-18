import { Card, Skeleton } from 'design-system-eduno'

import { SkeletonField, SkeletonLine } from '@/components/skeletons'

import { SETTINGS_SECTIONS } from '../../constants'

/**
 * Settings before the config answers. Both shapes of the menu are placeholders here: the
 * card of destinations on the phone and the rail beside the panel on a wide screen, plus
 * the form that opens on the right. Keeping the two-column grid is what stops the page
 * from jumping when the six sections mount.
 */
export const BusinessConfigSkeleton = () => (
  <div
    className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8"
    aria-hidden
  >
    <Card className="overflow-hidden lg:hidden">
      <div className="divide-y divide-border">
        {SETTINGS_SECTIONS.map((section, index) => (
          <div key={section.id} className="flex items-center gap-3.5 px-4 py-3.5">
            <Skeleton
              className="size-5 shrink-0 rounded-md"
              style={{ animationDelay: `${index * 60}ms` }}
            />
            <span className="flex min-w-0 flex-1 flex-col gap-1.5">
              <SkeletonLine className="h-3.5 w-32" delayMs={index * 60} />
              <SkeletonLine className="w-2/3" delayMs={index * 60} />
            </span>
          </div>
        ))}
      </div>
    </Card>

    <div className="hidden flex-col gap-0.5 lg:flex">
      {SETTINGS_SECTIONS.map((section, index) => (
        <div
          key={section.id}
          className="flex items-center gap-3 rounded-lg px-3 py-3"
        >
          <Skeleton
            className="size-4 shrink-0 rounded-md"
            style={{ animationDelay: `${index * 60}ms` }}
          />
          <SkeletonLine className="w-28" delayMs={index * 60} />
        </div>
      ))}
    </div>

    <Card className="hidden flex-col gap-6 p-6 lg:flex">
      <div className="flex flex-col gap-2">
        <SkeletonLine className="h-4 w-40" />
        <SkeletonLine className="w-3/5" delayMs={60} />
      </div>

      {[0, 1, 2].map(index => (
        <SkeletonField key={index} delayMs={index * 90} />
      ))}
    </Card>
  </div>
)
