import {
  Alert,
  Button,
  ClipboardList,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from 'design-system-eduno'
import { DateTime } from 'luxon'
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'

import { BranchTag } from '@/components/BranchTag'
import { DetailHeader } from '@/components/DetailHeader'
import { StatusBadge } from '@/components/StatusBadge'
import { AppointmentActivitySection } from '@/features/appointments/components/AppointmentActivitySection'
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer'
import type { IAppointment } from '@/features/appointments/types'
import { countOccupiedOnDay } from '@/features/appointments/utils/countOccupiedOnDay'
import { summarizeAppointmentHistory } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { toBusinessWeekday } from '@/utils/toBusinessWeekday'

import { ProfessionalAvatar } from '../../components/ProfessionalAvatar'
import { ProfessionalFormDrawer } from '../../components/ProfessionalFormDrawer'
import { PROFESSIONALS_COPY } from '../../constants'
import { useProfessional, useProfessionalAppointments } from '../../services'
import { ProfessionalNotificationsSection } from '../../components/ProfessionalNotificationsSection'
import { ProfessionalScheduleSection } from './components/ProfessionalScheduleSection'
import { ProfessionalServicesSection } from './components/ProfessionalServicesSection'
import { ProfessionalSummarySection } from './components/ProfessionalSummarySection'
import { ProfessionalDetailSkeleton } from './Skeleton'
import { agendaLinkForProfessional } from './utils/agendaLinkForProfessional'
import { isProfessionalDetailTab } from './utils/isProfessionalDetailTab'

export const ProfessionalDetailPage = () => {
  const { professionalId } = useParams<{ professionalId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const timeZone = useBusinessTimezone()
  const { branch, showSelector: showBranchSelector } = useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const professionalQuery = useProfessional({ id: professionalId ?? null })
  const historyQuery = useProfessionalAppointments({
    id: professionalId ?? null
  })
  const servicesQuery = useServices()
  const [isEditing, setIsEditing] = useState(false)
  const [selected, setSelected] = useState<IAppointment | null>(null)
  const requestedTab = searchParams.get('tab')
  const activeTab = isProfessionalDetailTab(requestedTab)
    ? requestedTab
    : 'summary'

  const branchProfessional = useMemo(
    () =>
      team.professionals.find(candidate => candidate.id === professionalId) ??
      null,
    [professionalId, team.professionals]
  )

  const offeredServices = useMemo(
    () =>
      (servicesQuery.data ?? []).filter(
        service =>
          professionalId && service.professionalIds.includes(professionalId)
      ),
    [professionalId, servicesQuery.data]
  )

  const appointments = useMemo(
    () => historyQuery.data ?? [],
    [historyQuery.data]
  )
  const counts = useMemo(
    () => summarizeAppointmentHistory(appointments),
    [appointments]
  )

  const professional = professionalQuery.data
  const weeklyHours = branchProfessional?.weeklyHours ?? null

  // Somebody off the book has no "today": the shift would read as a promise the agenda is
  // not going to keep.
  const todayShift =
    professional?.isActive && weeklyHours
      ? weeklyHours[toBusinessWeekday(timeZone)]
      : null
  const headerMeta = () => {
    if (!professional || !branchProfessional) return null
    if (!todayShift) return PROFESSIONALS_COPY.detail.todayClosedMeta

    const load =
      historyQuery.isLoading || historyQuery.error
        ? null
        : countOccupiedOnDay(
            appointments,
            timeZone,
            DateTime.now().setZone(timeZone)
          )

    return PROFESSIONALS_COPY.detail.todayMeta(
      PROFESSIONALS_COPY.today.shift(todayShift.start, todayShift.end),
      load
    )
  }

  const historyError = historyQuery.error ? (
    <Alert variant="destructive">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>{PROFESSIONALS_COPY.historyLoadError}</span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => void historyQuery.refetch()}
        >
          {PROFESSIONALS_COPY.retry}
        </Button>
      </div>
    </Alert>
  ) : null

  return (
    <div className="flex flex-col gap-6 p-4 md:p-0">
      <DetailHeader
        backLabel={PROFESSIONALS_COPY.backToList}
        onBack={() => routerManager.to({ name: AppRoutesEnum.PROFESSIONALS })}
        title={professional?.name ?? PROFESSIONALS_COPY.detailTitle}
        avatar={
          professional ? (
            <ProfessionalAvatar
              name={professional.name}
              avatarUrl={professional.avatarUrl}
              className="size-12 shrink-0"
              fallbackClassName="text-sm"
            />
          ) : null
        }
        meta={headerMeta()}
        badges={
          professional ? (
            <>
              <StatusBadge isActive={professional.isActive} />
              {/* The schedule below belongs to one branch: with several floors the ficha
                * has to say which one it is reading. */}
              {showBranchSelector && branch ? (
                <BranchTag names={[branch.name]} />
              ) : null}
            </>
          ) : null
        }
        actions={
          professional && branchProfessional && branch && professionalId ? (
            <>
              <Button asChild>
                <Link
                  to={agendaLinkForProfessional({ professionalId, timeZone })}
                >
                  <ClipboardList className="size-4" />
                  {PROFESSIONALS_COPY.detail.viewInAgenda}
                </Link>
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                {PROFESSIONALS_COPY.edit}
              </Button>
            </>
          ) : null
        }
      />

      {professionalQuery.error ? (
        <Alert variant="destructive">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{PROFESSIONALS_COPY.detailLoadError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void professionalQuery.refetch()}
            >
              {PROFESSIONALS_COPY.retry}
            </Button>
          </div>
        </Alert>
      ) : professionalQuery.isLoading || !professional || !professionalId ? (
        <div aria-busy="true">
          <span className="sr-only">{PROFESSIONALS_COPY.loadingDetail}</span>
          <ProfessionalDetailSkeleton />
        </div>
      ) : (
        <Tabs
          value={activeTab}
          onValueChange={value => {
            if (!isProfessionalDetailTab(value)) return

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
                {PROFESSIONALS_COPY.tabs.summary}
              </TabsTrigger>
              <TabsTrigger value="appointments">
                {PROFESSIONALS_COPY.tabs.appointments}
                {counts.total > 0 ? (
                  <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                    {counts.total}
                  </span>
                ) : null}
              </TabsTrigger>
              <TabsTrigger value="services">
                {PROFESSIONALS_COPY.tabs.services}
                {offeredServices.length > 0 ? (
                  <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                    {offeredServices.length}
                  </span>
                ) : null}
              </TabsTrigger>
              <TabsTrigger value="schedule">
                {PROFESSIONALS_COPY.tabs.schedule}
              </TabsTrigger>
              <TabsTrigger value="notifications">
                {PROFESSIONALS_COPY.tabs.notifications}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="summary">
            {historyError ?? (
              <ProfessionalSummarySection
                weeklyHours={weeklyHours}
                isScheduleLoading={team.isLoading}
                appointments={appointments}
                counts={counts}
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
                perspective="professional"
                isLoading={historyQuery.isLoading}
                emptyTitle={PROFESSIONALS_COPY.historyEmptyTitle}
                emptyDescription={PROFESSIONALS_COPY.historyEmptyDescription}
                onSelect={setSelected}
              />
            )}
          </TabsContent>

          <TabsContent value="services">
            <ProfessionalServicesSection
              services={offeredServices}
              isLoading={servicesQuery.isLoading}
            />
          </TabsContent>

          <TabsContent value="schedule">
            <ProfessionalScheduleSection
              branchId={branch?.id ?? null}
              professionalId={professionalId}
              weeklyHours={weeklyHours}
              isLoading={team.isLoading}
            />
          </TabsContent>

          <TabsContent value="notifications">
            <ProfessionalNotificationsSection professionalId={professionalId} />
          </TabsContent>
        </Tabs>
      )}

      <AppointmentDetailDrawer
        appointment={selected}
        professionals={team.professionals}
        services={servicesQuery.data ?? []}
        timeZone={timeZone}
        branchId={branch?.id}
        onClose={() => setSelected(null)}
      />

      {isEditing && branchProfessional && branch ? (
        <ProfessionalFormDrawer
          professional={branchProfessional}
          branchId={branch.id}
          branchName={branch.name}
          onClose={() => setIsEditing(false)}
        />
      ) : null}
    </div>
  )
}
