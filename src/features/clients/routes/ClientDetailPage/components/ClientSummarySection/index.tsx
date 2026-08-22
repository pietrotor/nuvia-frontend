import { Button, Check } from 'design-system-eduno'
import { useState } from 'react'

import { DetailSection } from '@/components/DetailSection'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import {
  AppointmentActivitySection,
  AppointmentHistorySummary
} from '@/features/appointments/components'
import { splitAppointmentHistory } from '@/features/appointments/utils/splitAppointmentHistory'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { phoneCallLink } from '@/utils/contactLinks'

import { CLIENTS_COPY } from '../../../../constants'
import type { IClientSummarySectionProps } from './types'

export const ClientSummarySection = ({
  client,
  appointments,
  counts,
  relation,
  timeZone,
  isLoading,
  onSelectAppointment
}: IClientSummarySectionProps) => {
  const { countryCode } = useBusinessCountry()
  const [hasCopiedPhone, setHasCopiedPhone] = useState(false)
  const { upcoming } = splitAppointmentHistory(appointments, timeZone)
  const hasClosedHistory =
    counts.attended + counts.noShow + counts.cancelled > 0

  const copyPhone = async () => {
    if (!client.phoneE164) return
    try {
      await navigator.clipboard.writeText(client.phoneE164)
      setHasCopiedPhone(true)
      window.setTimeout(() => setHasCopiedPhone(false), 2000)
    } catch {
      // The number remains selectable when clipboard access is blocked.
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,44rem)] lg:gap-12">
      <div className="flex flex-col gap-8">
        <DetailSection title={CLIENTS_COPY.detail.contact}>
          <div className="flex flex-col gap-2.5">
            <PhoneDisplay
              phoneE164={client.phoneE164}
              businessCountry={countryCode}
              className="text-base font-medium text-foreground"
            />
            {client.email ? (
              <a
                href={`mailto:${client.email}`}
                className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {client.email}
              </a>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              {client.phoneE164 ? (
                <>
                  <Button size="sm" variant="outline" asChild>
                    <a href={phoneCallLink(client.phoneE164)}>
                      {CLIENTS_COPY.detail.call}
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => void copyPhone()}
                  >
                    {hasCopiedPhone ? (
                      <>
                        <Check className="size-4" />
                        {CLIENTS_COPY.detail.copiedPhone}
                      </>
                    ) : (
                      CLIENTS_COPY.detail.copyPhone
                    )}
                  </Button>
                </>
              ) : null}
            </div>
          </div>
        </DetailSection>

        <DetailSection title={CLIENTS_COPY.detail.notes}>
          {client.notes?.trim() ? (
            <p className="whitespace-pre-line rounded-lg bg-muted/40 px-3 py-2.5 text-sm text-foreground">
              {client.notes.trim()}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {CLIENTS_COPY.detail.noNotes}
            </p>
          )}
        </DetailSection>

        {isLoading || hasClosedHistory ? (
          <DetailSection title={CLIENTS_COPY.detail.record}>
            <AppointmentHistorySummary
              counts={counts}
              favoriteService={relation.favoriteService}
              isLoading={isLoading}
            />
          </DetailSection>
        ) : null}
      </div>

      <div className="min-w-0">
        <AppointmentActivitySection
          appointments={upcoming}
          timeZone={timeZone}
          perspective="client"
          isLoading={isLoading}
          emptyTitle={CLIENTS_COPY.detail.noUpcomingTitle}
          emptyDescription={CLIENTS_COPY.detail.noUpcomingDescription}
          onSelect={onSelectAppointment}
        />
      </div>
    </div>
  )
}
