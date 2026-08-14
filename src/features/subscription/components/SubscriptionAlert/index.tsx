import { Alert, AlertDescription, AlertTitle } from 'design-system-eduno'

import { SUBSCRIPTION_COPY } from '../../constants'
import type { IMySubscription } from '../../types'

const isNearLimit = (subscription: IMySubscription) =>
  subscription.quotas.some(meter => {
    if (meter.limit === null || meter.limit === 0) return false
    return meter.used / meter.limit >= 0.9
  })

const isPastDue = (subscription: IMySubscription) =>
  subscription.status === 'past_due' || subscription.status === 'suspended'

const isExpired = (subscription: IMySubscription) =>
  new Date(subscription.currentPeriodEnd).getTime() <= Date.now()

interface ISubscriptionAlertProps {
  subscription: IMySubscription
}

export const SubscriptionAlert = ({
  subscription
}: ISubscriptionAlertProps) => {
  if (isExpired(subscription)) {
    return (
      <Alert variant="destructive">
        <AlertTitle>{SUBSCRIPTION_COPY.expiredTitle}</AlertTitle>
        <AlertDescription>
          {SUBSCRIPTION_COPY.expiredDescription}
        </AlertDescription>
      </Alert>
    )
  }

  if (isPastDue(subscription)) {
    return (
      <Alert variant="warning">
        <AlertTitle>{SUBSCRIPTION_COPY.pastDueTitle}</AlertTitle>
        <AlertDescription>
          {SUBSCRIPTION_COPY.pastDueDescription}
        </AlertDescription>
      </Alert>
    )
  }

  if (isNearLimit(subscription)) {
    return (
      <Alert variant="warning">
        <AlertTitle>{SUBSCRIPTION_COPY.nearLimitTitle}</AlertTitle>
        <AlertDescription>
          {SUBSCRIPTION_COPY.nearLimitDescription}
        </AlertDescription>
      </Alert>
    )
  }

  return null
}
