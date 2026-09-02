import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress
} from 'design-system-eduno'

import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'

import { STATUS_LABELS, SUBSCRIPTION_COPY, USAGE_LABELS } from '../../constants'
import type { IMySubscription, IUsageMeter } from '../../types'

interface ISubscriptionPlanCardProps {
  subscription: IMySubscription
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-BO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(iso))

const meterPercent = (meter: IUsageMeter) => {
  if (meter.limit === null || meter.limit === 0) return 0
  return Math.min(100, Math.round((meter.used / meter.limit) * 100))
}

const MeterRow = ({
  meter,
  labels
}: {
  meter: IUsageMeter
  labels: Record<string, string>
}) => {
  const label = labels[meter.key] ?? USAGE_LABELS[meter.key] ?? meter.key
  const limited = meter.limit !== null
  const percent = meterPercent(meter)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">
          {limited
            ? `${meter.used} / ${meter.limit}`
            : `${meter.used} · ${SUBSCRIPTION_COPY.unlimited}`}
        </span>
      </div>
      {limited ? <Progress value={percent} /> : null}
    </div>
  )
}

export const SubscriptionPlanCard = ({
  subscription
}: ISubscriptionPlanCardProps) => {
  const vocabulary = useTradeVocabulary()
  const usageLabels = {
    ...USAGE_LABELS,
    professionals: vocabulary.professionalsNav,
    services: vocabulary.servicesNav
  }
  const priceLabel = `${subscription.price.symbol} ${subscription.price.amount.replace(/\.00$/, '')}`

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>{SUBSCRIPTION_COPY.title}</CardTitle>
            <CardDescription>{SUBSCRIPTION_COPY.description}</CardDescription>
          </div>
          <Badge variant="secondary">
            {STATUS_LABELS[subscription.status] ?? subscription.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <p className="text-muted-foreground">Plan</p>
            <p className="font-medium">{subscription.plan.name}</p>
          </div>
          <div>
            <p className="text-muted-foreground">{SUBSCRIPTION_COPY.period}</p>
            <p className="font-medium">
              {formatDate(subscription.currentPeriodStart)} –{' '}
              {formatDate(subscription.currentPeriodEnd)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Precio</p>
            <p className="font-medium">{priceLabel}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {subscription.quotas.map(meter => (
            <MeterRow key={meter.key} meter={meter} labels={usageLabels} />
          ))}
          {subscription.caps
            .filter(meter => meter.limit !== null)
            .map(meter => (
              <MeterRow key={meter.key} meter={meter} labels={usageLabels} />
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
