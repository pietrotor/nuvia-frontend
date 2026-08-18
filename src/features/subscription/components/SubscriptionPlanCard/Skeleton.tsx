import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton
} from 'design-system-eduno'

import { SkeletonLine } from '@/components/skeletons'

import { SUBSCRIPTION_COPY } from '../../constants'

const METERS = 3

/**
 * The plan card while billing answers. Title and description are fixed copy, so they stay
 * real and only the figures are standing in: the three facts of the period across the
 * top, then the usage meters with their tracks at the height `Progress` gives them.
 */
export const SubscriptionPlanCardSkeleton = () => (
  <Card aria-busy="true">
    <CardHeader>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle>{SUBSCRIPTION_COPY.title}</CardTitle>
          <CardDescription>{SUBSCRIPTION_COPY.description}</CardDescription>
        </div>
        <Skeleton className="h-6 w-24 rounded-md" />
      </div>
    </CardHeader>

    <CardContent className="flex flex-col gap-6" aria-hidden>
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map(index => (
          <div key={index} className="flex flex-col gap-2">
            <SkeletonLine className="w-16" delayMs={index * 90} />
            <SkeletonLine className="h-3.5 w-28" delayMs={index * 90} />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {Array.from({ length: METERS }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <SkeletonLine className="h-3.5 w-32" delayMs={index * 90} />
              <SkeletonLine className="w-16" delayMs={index * 90} />
            </div>
            <Skeleton
              className="h-2 w-full rounded-full"
              style={{ animationDelay: `${index * 90}ms` }}
            />
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
)
