import { Button } from 'design-system-eduno'
import { DateTime } from 'luxon'
import type { ReactNode } from 'react'

import { DetailSection } from '@/components/DetailSection'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'

import { CLIENTS_COPY } from '../../../../constants'
import type { IClient } from '../../../../types'

interface IClientDataSectionProps {
  client: IClient
  onEdit: () => void
}

interface IClientDataFieldProps {
  label: string
  value?: ReactNode
}

const ClientDataField = ({ label, value }: IClientDataFieldProps) => {
  const isEmpty =
    value == null || (typeof value === 'string' && !value.trim())

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="break-words text-sm font-medium text-foreground">
        {isEmpty ? CLIENTS_COPY.detail.noData : value}
      </dd>
    </div>
  )
}

export const ClientDataSection = ({
  client,
  onEdit
}: IClientDataSectionProps) => {
  const { countryCode } = useBusinessCountry()
  const birthDate = client.birthDate
    ? DateTime.fromISO(client.birthDate)
        .setLocale('es')
        .toLocaleString(DateTime.DATE_MED)
    : null

  return (
    <div className="flex max-w-4xl flex-col gap-8">
      <DetailSection
        title={CLIENTS_COPY.detail.personalData}
        action={
          <Button size="sm" variant="outline" onClick={onEdit}>
            {CLIENTS_COPY.edit}
          </Button>
        }
      >
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <ClientDataField label={CLIENTS_COPY.fields.name} value={client.name} />
          <ClientDataField
            label={CLIENTS_COPY.fields.phone}
            value={
              client.phoneE164 ? (
                <PhoneDisplay
                  phoneE164={client.phoneE164}
                  businessCountry={countryCode}
                />
              ) : null
            }
          />
          <ClientDataField
            label={CLIENTS_COPY.fields.email}
            value={client.email}
          />
          <ClientDataField
            label={CLIENTS_COPY.fields.birthDate}
            value={birthDate}
          />
          <ClientDataField
            label={CLIENTS_COPY.fields.identificationType}
            value={client.identificationType}
          />
          <ClientDataField
            label={CLIENTS_COPY.fields.identificationNumber}
            value={client.identificationNumber}
          />
          <ClientDataField
            label={CLIENTS_COPY.fields.address}
            value={client.address}
          />
        </dl>
      </DetailSection>

      <DetailSection title={CLIENTS_COPY.detail.notes}>
        {client.notes?.trim() ? (
          <p className="max-w-2xl whitespace-pre-line text-sm leading-6 text-foreground">
            {client.notes.trim()}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {CLIENTS_COPY.detail.noNotes}
          </p>
        )}
      </DetailSection>
    </div>
  )
}
