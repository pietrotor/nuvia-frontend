import { Button, Check } from 'design-system-eduno'
import { useState } from 'react'

import { DetailSection } from '@/components/DetailSection'
import {
  AppointmentActivitySection,
  AppointmentHistorySummary
} from '@/features/appointments/components'
import type { IAppointment } from '@/features/appointments/types'
import type { IAppointmentRelation } from '@/features/appointments/utils/describeAppointmentRelation'
import type { IAppointmentHistoryCounts } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { splitAppointmentHistory } from '@/features/appointments/utils/splitAppointmentHistory'
import { phoneCallLink } from '@/utils/contactLinks'
import { formatPhoneDisplay } from '@/utils/formatPhoneDisplay'

import { CLIENTS_COPY } from '../../../../constants'
import type { IClient } from '../../../../types'

interface IClientSummarySectionProps {
  client: IClient
  appointments: IAppointment[]
  counts: IAppointmentHistoryCounts
  relation: IAppointmentRelation
  timeZone: string
  isLoading: boolean
  onSelectAppointment: (appointment: IAppointment) => void
}

export const ClientSummarySection = ({
  client,
  appointments,
  counts,
  relation,
  timeZone,
  isLoading,
  onSelectAppointment
}: IClientSummarySectionProps) => {
  const [hasCopiedPhone, setHasCopiedPhone] = useState(false)
  const { upcoming } = splitAppointmentHistory(appointments, timeZone)
  const hasClosedHistory =
    counts.attended + counts.noShow + counts.cancelled > 0

  const copyPhone = async () => {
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
            <p className="text-base font-medium tabular-nums text-foreground">
              {formatPhoneDisplay(client.phoneE164)}
            </p>
            {client.email ? (
              <a
                href={`mailto:${client.email}`}
                className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {client.email}
              </a>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" asChild>
                <a href={phoneCallLink(client.phoneE164)}>
                  {CLIENTS_COPY.detail.call}
                </a>
              </Button>
              <Button size="sm" variant="ghost" onClick={() => void copyPhone()}>
                {hasCopiedPhone ? (
                  <>
                    <Check className="size-4" />
                    {CLIENTS_COPY.detail.copiedPhone}
                  </>
                ) : (
                  CLIENTS_COPY.detail.copyPhone
                )}
              </Button>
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
