import { useState, type ComponentType } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  Button,
  CalendarDays,
  TrendingUp,
  X
} from 'design-system-eduno'

import { SUPPORT_WHATSAPP } from '@/config'
import { cn } from '@/utils/cn'
import { whatsappLink } from '@/utils/contactLinks'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { resolveRoutePath } from '@/utils/resolveRoutePath'

import { SUBSCRIPTION_ALERT_COPY, SUBSCRIPTION_COPY } from '../../constants'
import type { IMySubscription } from '../../types'

type AlertKind = 'expired' | 'pastDue' | 'nearLimit'

const isNearLimit = (subscription: IMySubscription) =>
  subscription.quotas.some(meter => {
    if (meter.limit === null || meter.limit === 0) return false
    return meter.used / meter.limit >= 0.9
  })

const isPastDue = (subscription: IMySubscription) =>
  subscription.status === 'past_due' || subscription.status === 'suspended'

const isExpired = (subscription: IMySubscription) =>
  new Date(subscription.currentPeriodEnd).getTime() <= Date.now()

const resolveKind = (subscription: IMySubscription): AlertKind | null => {
  if (isExpired(subscription)) return 'expired'
  if (isPastDue(subscription)) return 'pastDue'
  if (isNearLimit(subscription)) return 'nearLimit'
  return null
}

const ALERTS: Record<
  AlertKind,
  {
    title: string
    description: string
    icon: ComponentType<{ className?: string }>
    tone: string
    offersRenewal: boolean
  }
> = {
  expired: {
    title: SUBSCRIPTION_COPY.expiredTitle,
    description: SUBSCRIPTION_COPY.expiredDescription,
    icon: CalendarDays,
    tone: 'bg-destructive/10 text-destructive',
    offersRenewal: true
  },
  pastDue: {
    title: SUBSCRIPTION_COPY.pastDueTitle,
    description: SUBSCRIPTION_COPY.pastDueDescription,
    icon: AlertTriangle,
    tone: 'bg-warning/15 text-warning',
    offersRenewal: true
  },
  nearLimit: {
    title: SUBSCRIPTION_COPY.nearLimitTitle,
    description: SUBSCRIPTION_COPY.nearLimitDescription,
    icon: TrendingUp,
    tone: 'bg-warning/15 text-warning',
    offersRenewal: false
  }
}

const PLAN_SETTINGS_PATH = `${resolveRoutePath(AppRoutesEnum.BUSINESS_CONFIG)}?section=plan`

const renewalLink = (planName: string) =>
  SUPPORT_WHATSAPP
    ? `${whatsappLink(SUPPORT_WHATSAPP)}?text=${encodeURIComponent(
        SUBSCRIPTION_ALERT_COPY.renewMessage(planName)
      )}`
    : null

interface ISubscriptionAlertProps {
  subscription: IMySubscription
  className?: string
}

/**
 * Dismissing only lasts until the page reloads: the plan still needs attention, so the
 * reminder comes back. It is keyed by kind so a new, more urgent notice is never hidden
 * by having closed a milder one.
 */
export const SubscriptionAlert = ({
  subscription,
  className
}: ISubscriptionAlertProps) => {
  const [dismissedKind, setDismissedKind] = useState<AlertKind | null>(null)

  const kind = resolveKind(subscription)
  if (!kind || kind === dismissedKind) return null

  const alert = ALERTS[kind]
  const Icon = alert.icon
  const renewHref = alert.offersRenewal
    ? renewalLink(subscription.plan.name)
    : null

  return (
    <div className={className}>
      <div
        role={kind === 'nearLimit' ? 'status' : 'alert'}
        className="flex items-start gap-3 rounded-xl bg-card p-4 shadow-surface sm:items-center"
      >
        <span
          aria-hidden="true"
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-full',
            alert.tone
          )}
        >
          <Icon className="size-4" />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="text-balance text-sm font-semibold text-foreground">
              {alert.title}
            </p>
            <p className="text-pretty text-sm text-muted-foreground">
              {alert.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {renewHref ? (
              <>
                <Button size="sm" asChild>
                  <a href={renewHref} target="_blank" rel="noreferrer">
                    {SUBSCRIPTION_ALERT_COPY.renew}
                  </a>
                </Button>
                <Button size="sm" variant="ghost" asChild>
                  <Link to={PLAN_SETTINGS_PATH}>
                    {SUBSCRIPTION_ALERT_COPY.viewPlan}
                  </Link>
                </Button>
              </>
            ) : (
              <Button size="sm" asChild>
                <Link to={PLAN_SETTINGS_PATH}>
                  {SUBSCRIPTION_ALERT_COPY.viewPlan}
                </Link>
              </Button>
            )}
          </div>
        </div>

        <Button
          size="icon"
          variant="ghost"
          aria-label={SUBSCRIPTION_ALERT_COPY.dismiss}
          onClick={() => setDismissedKind(kind)}
          className="-my-1 -mr-1 size-8 shrink-0 text-muted-foreground"
        >
          <X className="size-4" />
        </Button>
      </div>
    </div>
  )
}
