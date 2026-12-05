import {
  Button,
  Check,
  FileText,
  MapPin,
  PartyPopper,
  Plus,
  Smartphone
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useState, type ReactNode } from 'react'

import { DetailPanel } from '@/components/DetailPanel'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import { cn } from '@/utils/cn'
import { phoneCallLink } from '@/utils/contactLinks'

import { CLIENTS_COPY } from '../../../../constants'
import type { IClient } from '../../../../types'

interface IClientProfileColumnProps {
  client: IClient
  onEdit: () => void
}

type TIconTone = 'primary' | 'highlight' | 'muted'

interface IProfileRowProps {
  icon: ReactNode
  label: string
  value?: ReactNode
  iconTone?: TIconTone
  children?: ReactNode
}

const ICON_TONE: Record<TIconTone, string> = {
  primary: 'bg-primary/10 text-primary',
  highlight: 'bg-highlight/15 text-highlight-foreground',
  muted: 'bg-muted text-muted-foreground'
}

const ProfileRow = ({
  icon,
  label,
  value,
  iconTone = 'primary',
  children
}: IProfileRowProps) => {
  const isEmpty = value == null || value === ''

  return (
    <li className="flex items-start gap-3 px-5 py-3">
      <span
        aria-hidden
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold',
          ICON_TONE[iconTone]
        )}
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span
          className={cn(
            'break-words text-sm',
            isEmpty ? 'text-muted-foreground/70' : 'font-medium text-foreground'
          )}
        >
          {isEmpty ? CLIENTS_COPY.detail.profile.notLoaded : value}
        </span>
        {children}
      </div>
    </li>
  )
}

/**
 * What stays true about the person between visits: how to reach them, the paperwork,
 * and what the team wrote down. Every field keeps its row even when empty, so the owner
 * sees what is missing instead of guessing what the ficha can hold.
 */
export const ClientProfileColumn = ({
  client,
  onEdit
}: IClientProfileColumnProps) => {
  const { countryCode } = useBusinessCountry()
  const [hasCopiedPhone, setHasCopiedPhone] = useState(false)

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

  const identification = [
    client.identificationType,
    client.identificationNumber
  ]
    .map(part => part?.trim())
    .filter(Boolean)
    .join(' ')
  const birthDate = client.birthDate
    ? DateTime.fromISO(client.birthDate)
        .setLocale('es')
        .toFormat("d 'de' LLLL 'de' yyyy")
    : null
  const notes = client.notes?.trim()

  return (
    <div className="flex flex-col gap-6">
      <DetailPanel title={CLIENTS_COPY.detail.profile.title}>
        <ul className="divide-y divide-border border-t border-border">
          <ProfileRow
            icon={<Smartphone className="size-4" />}
            label={CLIENTS_COPY.detail.profile.whatsapp}
            value={
              client.phoneE164 ? (
                <PhoneDisplay
                  phoneE164={client.phoneE164}
                  businessCountry={countryCode}
                />
              ) : null
            }
          >
            {client.phoneE164 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" asChild>
                  <a href={phoneCallLink(client.phoneE164)}>
                    {CLIENTS_COPY.detail.call}
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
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
              </div>
            ) : null}
          </ProfileRow>
          <ProfileRow
            icon="@"
            label={CLIENTS_COPY.detail.profile.email}
            value={
              client.email ? (
                <a
                  href={`mailto:${client.email}`}
                  className="underline-offset-4 hover:underline"
                >
                  {client.email}
                </a>
              ) : null
            }
          />
          <ProfileRow
            icon={<PartyPopper className="size-4" />}
            iconTone="highlight"
            label={CLIENTS_COPY.detail.profile.birthDate}
            value={birthDate}
          />
          <ProfileRow
            icon={<FileText className="size-4" />}
            label={CLIENTS_COPY.detail.profile.identification}
            value={identification}
          />
          <ProfileRow
            icon={<MapPin className="size-4" />}
            label={CLIENTS_COPY.detail.profile.address}
            value={client.address?.trim()}
          />
        </ul>
      </DetailPanel>

      <DetailPanel
        title={CLIENTS_COPY.detail.notes.title}
        description={CLIENTS_COPY.detail.notes.hint}
      >
        <div className="px-5 pb-5">
          {notes ? (
            <p className="whitespace-pre-line text-pretty rounded-lg bg-highlight/15 px-3.5 py-3 text-sm leading-6 text-foreground">
              {notes}
            </p>
          ) : (
            <div className="flex flex-col items-start gap-3">
              <p className="text-pretty text-sm text-muted-foreground">
                {CLIENTS_COPY.detail.notes.empty}
              </p>
              <Button size="sm" variant="outline" onClick={onEdit}>
                <Plus className="size-4" />
                {CLIENTS_COPY.detail.notes.add}
              </Button>
            </div>
          )}
        </div>
      </DetailPanel>
    </div>
  )
}
