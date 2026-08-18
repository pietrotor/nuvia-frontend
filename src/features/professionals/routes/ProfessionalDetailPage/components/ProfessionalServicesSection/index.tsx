import { DetailSection } from '@/components/DetailSection'
import { formatMoney } from '@/utils/formatMoney'

import { PROFESSIONALS_COPY } from '../../../../constants'
import { ProfessionalServicesSkeleton } from '../../Skeleton'
import type { IProfessionalServicesSectionProps } from './types'

/** What she does and what it costs: divided rows, the price as the value of each one. */
export const ProfessionalServicesSection = ({
  services,
  isLoading
}: IProfessionalServicesSectionProps) => (
  <DetailSection
    title={PROFESSIONALS_COPY.detail.services}
    count={isLoading ? undefined : services.length}
  >
    {isLoading ? (
      <ProfessionalServicesSkeleton />
    ) : services.length === 0 ? (
      <p className="text-sm text-muted-foreground">
        {PROFESSIONALS_COPY.detail.noServices}
      </p>
    ) : (
      <ul className="flex flex-col divide-y divide-border">
        {services.map(service => (
          <li
            key={service.id}
            className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0"
          >
            <span className="min-w-0 truncate text-sm text-foreground">
              {service.name}
            </span>
            <span className="flex shrink-0 items-baseline gap-2 text-xs tabular-nums">
              <span className="text-muted-foreground">
                {service.durationMinutes} min
              </span>
              <span className="font-medium text-foreground">
                {formatMoney(service.price)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    )}
  </DetailSection>
)
