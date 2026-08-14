import {
  Alert,
  Button,
  Skeleton,
  Smartphone,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

import { DetailHeader } from '@/components/DetailHeader'
import { InitialsAvatar } from '@/components/table-cells'
import { AppointmentActivitySection } from '@/features/appointments/components/AppointmentActivitySection'
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer'
import { APPOINTMENT_STATUS_META } from '@/features/appointments/constants'
import {
  AppointmentStatusEnum,
  type IAppointment
} from '@/features/appointments/types'
import { describeAppointmentRelation } from '@/features/appointments/utils/describeAppointmentRelation'
import { summarizeAppointmentHistory } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { routerManager } from '@/routes'
import { cn } from '@/utils/cn'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { whatsappLink } from '@/utils/contactLinks'

import { ClientFormDrawer } from '../../components/ClientFormDrawer'
import { CLIENTS_COPY } from '../../constants'
import { useClient, useClientAppointments } from '../../services'
import { ClientActivitySection } from './components/ClientActivitySection'
import { ClientDataSection } from './components/ClientDataSection'
import { ClientSummarySection } from './components/ClientSummarySection'

const CLIENT_DETAIL_TABS = ['summary', 'appointments', 'data', 'activity'] as const
type TClientDetailTab = (typeof CLIENT_DETAIL_TABS)[number]

const isClientDetailTab = (value: string | null): value is TClientDetailTab =>
  CLIENT_DETAIL_TABS.some(tab => tab === value)

export const ClientDetailPage = () => {
  const { clientId } = useParams<{ clientId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const timeZone = useBusinessTimezone()
  const clientQuery = useClient({ id: clientId ?? null })
  const historyQuery = useClientAppointments({ id: clientId ?? null })
  const { branch } = useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const [isEditing, setIsEditing] = useState(false)
  const [selected, setSelected] = useState<IAppointment | null>(null)
  const requestedTab = searchParams.get('tab')
  const activeTab = isClientDetailTab(requestedTab) ? requestedTab : 'summary'

  const client = clientQuery.data
  const appointments = useMemo(() => historyQuery.data ?? [], [historyQuery.data])
  const counts = useMemo(
    () => summarizeAppointmentHistory(appointments),
    [appointments]
  )
  const relation = useMemo(
    () => describeAppointmentRelation(appointments, timeZone),
    [appointments, timeZone]
  )

  const relationLine = () => {
    if (historyQuery.isLoading || historyQuery.error) return null
    if (!relation.firstAt) return CLIENTS_COPY.detail.noAppointments

    const since = CLIENTS_COPY.detail.since(relation.firstAt.toFormat('LLLL yyyy'))
    const last = relation.lastAttendedAt
      ? CLIENTS_COPY.detail.lastVisit(
          relation.lastAttendedAt.toRelative({ base: DateTime.now() }) ?? ''
        )
      : CLIENTS_COPY.detail.neverVisited

    return `${since} · ${last}`
  }

  const historyError = historyQuery.error ? (
    <Alert variant="destructive">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>{CLIENTS_COPY.historyLoadError}</span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => void historyQuery.refetch()}
        >
          {CLIENTS_COPY.retry}
        </Button>
      </div>
    </Alert>
  ) : null

  return (
    <div className="flex flex-col gap-6 p-4 md:p-0">
      <DetailHeader
        backLabel={CLIENTS_COPY.backToList}
        onBack={() => routerManager.to({ name: AppRoutesEnum.CLIENTS })}
        title={client?.name ?? CLIENTS_COPY.detailTitle}
        avatar={
          client ? (
            <InitialsAvatar name={client.name} className="size-12 text-sm" />
          ) : null
        }
        meta={client ? relationLine() : null}
        badges={
          counts.noShow > 0 ? (
            <span
              className={cn(
                'rounded-md px-2 py-0.5 text-xs font-medium',
                APPOINTMENT_STATUS_META[AppointmentStatusEnum.NO_SHOW].badge
              )}
            >
              {CLIENTS_COPY.detail.noShowWarning(counts.noShow)}
            </span>
          ) : null
        }
        actions={
          client ? (
            <>
              <Button asChild>
                <a
                  href={whatsappLink(client.phoneE164)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Smartphone className="size-4" />
                  {CLIENTS_COPY.detail.whatsapp}
                </a>
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                {CLIENTS_COPY.edit}
              </Button>
            </>
          ) : null
        }
      />

      {clientQuery.error ? (
        <Alert variant="destructive">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{CLIENTS_COPY.detailLoadError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void clientQuery.refetch()}
            >
              {CLIENTS_COPY.retry}
            </Button>
          </div>
        </Alert>
      ) : clientQuery.isLoading || !client ? (
        <div className="flex flex-col gap-4" aria-busy="true">
          <span className="sr-only">{CLIENTS_COPY.loadingDetail}</span>
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      ) : (
        <Tabs
          value={activeTab}
          onValueChange={value => {
            if (!isClientDetailTab(value)) return

            const next = new URLSearchParams(searchParams)
            if (value === 'summary') next.delete('tab')
            else next.set('tab', value)
            setSearchParams(next, { replace: true })
          }}
          className="flex flex-col gap-6"
        >
          <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
            <TabsList>
              <TabsTrigger value="summary">
                {CLIENTS_COPY.tabs.summary}
              </TabsTrigger>
              <TabsTrigger value="appointments">
                {CLIENTS_COPY.tabs.appointments}
                {counts.total > 0 ? (
                  <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                    {counts.total}
                  </span>
                ) : null}
              </TabsTrigger>
              <TabsTrigger value="data">{CLIENTS_COPY.tabs.data}</TabsTrigger>
              <TabsTrigger value="activity">
                {CLIENTS_COPY.tabs.activity}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="summary">
            {historyError ?? (
              <ClientSummarySection
                client={client}
                appointments={appointments}
                counts={counts}
                relation={relation}
                timeZone={timeZone}
                isLoading={historyQuery.isLoading}
                onSelectAppointment={setSelected}
              />
            )}
          </TabsContent>

          <TabsContent value="appointments">
            {historyError ?? (
              <AppointmentActivitySection
                appointments={appointments}
                timeZone={timeZone}
                perspective="client"
                isLoading={historyQuery.isLoading}
                emptyTitle={CLIENTS_COPY.historyEmptyTitle}
                emptyDescription={CLIENTS_COPY.historyEmptyDescription}
                onSelect={setSelected}
              />
            )}
          </TabsContent>

          <TabsContent value="data">
            <ClientDataSection client={client} onEdit={() => setIsEditing(true)} />
          </TabsContent>

          <TabsContent value="activity">
            {historyError ??
              (historyQuery.isLoading ? (
                <div className="flex flex-col gap-3" aria-busy="true">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : (
                <ClientActivitySection
                  appointments={appointments}
                  timeZone={timeZone}
                />
              ))}
          </TabsContent>
        </Tabs>
      )}

      <AppointmentDetailDrawer
        appointment={selected}
        professionals={team.professionals}
        timeZone={timeZone}
        branchId={branch?.id}
        onClose={() => setSelected(null)}
      />

      {isEditing && clientId ? (
        <ClientFormDrawer
          clientId={clientId}
          onClose={() => setIsEditing(false)}
        />
      ) : null}
    </div>
  )
}
