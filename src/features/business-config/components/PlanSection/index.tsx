import { Alert, Button } from 'design-system-eduno'

import { SubscriptionPlanCard } from '@/features/subscription/components/SubscriptionPlanCard'
import { SubscriptionPlanCardSkeleton } from '@/features/subscription/components/SubscriptionPlanCard/Skeleton'
import { SUBSCRIPTION_COPY } from '@/features/subscription/constants'
import { useMySubscription } from '@/features/subscription/services'

/**
 * The only read-only section. It keeps its own query so the rest of settings does not wait
 * for billing to answer.
 */
export const PlanSection = () => {
  const subscriptionQuery = useMySubscription()

  if (subscriptionQuery.error) {
    return (
      <Alert variant="destructive">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>{SUBSCRIPTION_COPY.loadError}</span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void subscriptionQuery.refetch()}
          >
            {SUBSCRIPTION_COPY.retry}
          </Button>
        </div>
      </Alert>
    )
  }

  if (subscriptionQuery.isLoading || !subscriptionQuery.data) {
    return <SubscriptionPlanCardSkeleton />
  }

  return <SubscriptionPlanCard subscription={subscriptionQuery.data} />
}
