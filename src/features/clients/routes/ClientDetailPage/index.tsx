import { Alert, Button, Pencil, Smartphone } from 'design-system-eduno'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

import { DetailHeader } from '@/components/DetailHeader'
import { InitialsAvatar } from '@/components/table-cells'
import { KeyFactsCardSkeleton } from '@/components/KeyFactsCard/Skeleton'
import {
  AppointmentHistoryPanel,
  UpcomingAppointmentsPanel
} from '@/features/appointments/components'
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer'
import type { IAppointment } from '@/features/appointments/types'
import { describeAppointmentRelation } from '@/features/appointments/utils/describeAppointmentRelation'
import { splitAppointmentHistory } from '@/features/appointments/utils/splitAppointmentHistory'
import { summarizeAppointmentHistory } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { useTradeVocabulary } from '@/hooks/useTradeVocabulary'
import { routerManager } from '@/routes'
import { capitalize } from '@/utils/capitalize'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { whatsappLink } from '@/utils/contactLinks'

import { ClientFormDrawer } from '../../components/ClientFormDrawer'
import { CLIENTS_COPY } from '../../constants'
import { useClient, useClientAppointments } from '../../services'
import { ClientKeyFacts } from './components/ClientKeyFacts'
import { ClientProfileColumn } from './components/ClientProfileColumn'
import { CLIENT_DETAIL_GRID } from './constants'
import { ClientAppointmentsSkeleton, ClientDetailSkeleton } from './Skeleton'

export const ClientDetailPage = () => {
  const { clientId } = useParams<{ clientId: string }>()
  const timeZone = useBusinessTimezone()
  const { lexicon } = useTradeVocabulary()
  const clientQuery = useClient({ id: clientId ?? null })
  const historyQuery = useClientAppointments({ id: clientId ?? null })
  const { branch } = useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const servicesQuery = useServices()
  const [isEditing, setIsEditing] = useState(false)
  const [selected, setSelected] = useState<IAppointment | null>(null)

  const client = clientQuery.data
  const appointments = useMemo(
    () => historyQuery.data ?? [],
    [historyQuery.data]
  )
  const counts = useMemo(
    () => summarizeAppointmentHistory(appointments),
    [appointments]
  )
  const relation = useMemo(
    () => describeAppointmentRelation(appointments, timeZone),
    [appointments, timeZone]
  )
  const { upcoming, past } = useMemo(
    () => splitAppointmentHistory(appointments, timeZone),
    [appointments, timeZone]
  )

  const relationLine = () => {
    if (historyQuery.isLoading || historyQuery.error) return null
    if (!relation.firstAt) return CLIENTS_COPY.detail.noAppointments

    return CLIENTS_COPY.detail.since(
      capitalize(lexicon.client),
      relation.firstAt.toFormat('LLLL yyyy')
    )
  }

  const renderAppointments = () => {
    if (historyQuery.isLoading) return <ClientAppointmentsSkeleton />

    if (historyQuery.error) {
      return (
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
      )
    }

    return (
      <>
        <UpcomingAppointmentsPanel
          upcoming={upcoming}
          perspective="client"
          timeZone={timeZone}
          emptyTitle={CLIENTS_COPY.detail.upcoming.emptyTitle}
          emptyDescription={CLIENTS_COPY.detail.upcoming.emptyDescription}
          emptyAction={
            client?.phoneE164 ? (
              <Button variant="outline" size="sm" asChild className="w-fit">
                <a
                  href={whatsappLink(client.phoneE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Smartphone className="size-4" />
                  {CLIENTS_COPY.detail.whatsapp}
                </a>
              </Button>
            ) : null
          }
          onSelect={setSelected}
        />
        <AppointmentHistoryPanel
          past={past}
          perspective="client"
          timeZone={timeZone}
          emptyTitle={CLIENTS_COPY.detail.history.emptyTitle}
          emptyDescription={CLIENTS_COPY.detail.history.emptyDescription}
          onSelect={setSelected}
        />
      </>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-0">
      <DetailHeader
        backLabel={CLIENTS_COPY.backToList(lexicon.clientPlural)}
        onBack={() => routerManager.to({ name: AppRoutesEnum.CLIENTS })}
        title={client?.name ?? CLIENTS_COPY.unnamedClient}
        avatar={
          client ? (
            <InitialsAvatar name={client.name} size="lg" withHalo />
          ) : null
        }
        meta={client ? relationLine() : null}
        actions={
          client ? (
            <>
              {client.phoneE164 ? (
                <Button asChild>
                  <a
                    href={whatsappLink(client.phoneE164)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Smartphone className="size-4" />
                    {CLIENTS_COPY.detail.whatsapp}
                  </a>
                </Button>
              ) : null}
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Pencil className="size-4" />
                {CLIENTS_COPY.detail.editData}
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
        <div aria-busy="true">
          <span className="sr-only">{CLIENTS_COPY.loadingDetail}</span>
          <ClientDetailSkeleton />
        </div>
      ) : (
        <div className={CLIENT_DETAIL_GRID.page}>
          {historyQuery.isLoading ? (
            <KeyFactsCardSkeleton />
          ) : historyQuery.error ? null : (
            <ClientKeyFacts
              appointments={appointments}
              counts={counts}
              favoriteService={relation.favoriteService}
              timeZone={timeZone}
            />
          )}
          <div className={CLIENT_DETAIL_GRID.columns}>
            <div className={CLIENT_DETAIL_GRID.column}>
              {renderAppointments()}
            </div>
            <div className={CLIENT_DETAIL_GRID.column}>
              <ClientProfileColumn
                client={client}
                onEdit={() => setIsEditing(true)}
              />
            </div>
          </div>
        </div>
      )}

      <AppointmentDetailDrawer
        appointment={selected}
        professionals={team.professionals}
        services={servicesQuery.data ?? []}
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
