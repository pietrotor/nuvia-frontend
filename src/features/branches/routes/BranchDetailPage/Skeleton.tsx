import { Card, CardContent, CardHeader } from 'design-system-eduno'

import { SkeletonField, SkeletonLine, SkeletonTabsList } from '@/components/skeletons'

/**
 * The branch detail while it loads. It opens on the data tab, which is a form, so the
 * placeholder is the tab bar over a card of labelled fields rather than one tall block.
 */
export const BranchDetailSkeleton = () => (
  <div className="flex flex-col gap-4" aria-hidden>
    <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <SkeletonTabsList
        widths={['w-14', 'w-16', 'w-14', 'w-20', 'w-16', 'w-16']}
      />
    </div>

    <Card>
      <CardHeader>
        <div className="flex flex-col gap-2">
          <SkeletonLine className="h-4 w-40" />
          <SkeletonLine className="w-3/5" delayMs={60} />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {[0, 1, 2].map(index => (
          <SkeletonField key={index} delayMs={index * 90} />
        ))}
      </CardContent>
    </Card>
  </div>
)
