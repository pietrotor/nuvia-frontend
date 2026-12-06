import {
  Alert,
  Button,
  ClipboardList,
  LayoutDashboard,
  Pencil,
  Settings,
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
import { KeyFactsCardSkeleton } from '@/components/KeyFactsCard/Skeleton'
import { StatusBadge } from '@/components/StatusBadge'
import {
  AppointmentHistoryPanel,
  UpcomingAppointmentsPanel
} from '@/features/appointments/components'
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer'
import type { IAppointment } from '@/features/appointments/types'
import { countOccupiedOnDay } from '@/features/appointments/utils/countOccupiedOnDay'
import { splitAppointmentHistory } from '@/features/appointments/utils/splitAppointmentHistory'
import { summarizeAppointmentHistory } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { routerManager } from '@/routes'
import { cn } from '@/utils/cn'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { toBusinessWeekday } from '@/utils/toBusinessWeekday'

import { ProfessionalAvatar } from '../../components/ProfessionalAvatar'
import { getAvatarTint } from '../../components/ProfessionalAvatar/utils/getAvatarTint'
import { ProfessionalFormDrawer } from '../../components/ProfessionalFormDrawer'
import { ProfessionalNotificationsSection } from '../../components/ProfessionalNotificationsSection'
import { ProfessionalServiceWindowsSection } from '../../components/ProfessionalServiceWindowsSection'
import { PROFESSIONALS_COPY } from '../../constants'
import { useCalendarReturnNotice } from '../../hooks/useCalendarReturnNotice'
import { useProfessional, useProfessionalAppointments } from '../../services'
import { ProfessionalKeyFacts } from './components/ProfessionalKeyFacts'
import { ProfessionalSideColumn } from './components/ProfessionalSideColumn'
import { PROFESSIONAL_DETAIL_GRID } from './constants'
import {
  ProfessionalAppointmentsSkeleton,
  ProfessionalDetailSkeleton
} from './Skeleton'
import type { TProfessionalDetailTab } from './types'
import { agendaLinkForProfessional } from './utils/agendaLinkForProfessional'
import { isProfessionalDetailTab } from './utils/isProfessionalDetailTab'

export const ProfessionalDetailPage = () => {
  const { professionalId } = useParams<{ professionalId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  useCalendarReturnNotice()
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

  const changeTab = (value: TProfessionalDetailTab) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'summary') next.delete('tab')
    else next.set('tab', value)
    setSearchParams(next, { replace: true })
  }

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
          service.isActive &&
          professionalId &&
          service.professionalIds.includes(professionalId)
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
  const { upcoming, past } = useMemo(
    () => splitAppointmentHistory(appointments, timeZone),
    [appointments, timeZone]
  )

  const professional = professionalQuery.data
  const weeklyHours = branchProfessional?.weeklyHours ?? null
  const today = toBusinessWeekday(timeZone)

  // Somebody off the book has no "today": the shift would read as a promise the agenda is
  // not going to keep.
  const todayShift =
    professional?.isActive && weeklyHours ? weeklyHours[today] : null
  const todayLoad =
    historyQuery.isLoading || historyQuery.error
      ? null
      : countOccupiedOnDay(
          appointments,
          timeZone,
          DateTime.now().setZone(timeZone)
        )

  const canEdit = Boolean(branchProfessional && branch)

  const renderAppointments = () => {
    if (historyQuery.isLoading) return <ProfessionalAppointmentsSkeleton />

    if (historyQuery.error) {
      return (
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
      )
    }

    return (
      <>
        <UpcomingAppointmentsPanel
          upcoming={upcoming}
          perspective="professional"
          timeZone={timeZone}
          emptyTitle={PROFESSIONALS_COPY.detail.noUpcomingTitle}
          emptyDescription={PROFESSIONALS_COPY.detail.noUpcomingDescription}
          onSelect={setSelected}
        />
        <AppointmentHistoryPanel
          past={past}
          perspective="professional"
          timeZone={timeZone}
          emptyTitle={PROFESSIONALS_COPY.historyEmptyTitle}
          emptyDescription={PROFESSIONALS_COPY.historyEmptyDescription}
          onSelect={setSelected}
        />
      </>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-0">
      <DetailHeader
        backLabel={PROFESSIONALS_COPY.backToList}
        onBack={() => routerManager.to({ name: AppRoutesEnum.PROFESSIONALS })}
        title={professional?.name ?? PROFESSIONALS_COPY.detailTitle}
        avatar={
          professional ? (
            <span className="relative inline-flex shrink-0">
              <span
                aria-hidden
                className={cn(
                  'pointer-events-none absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-xl',
                  getAvatarTint(professional.name, !professional.isActive)
                    .fallbackBg
                )}
              />
              <ProfessionalAvatar
                name={professional.name}
                avatarUrl={professional.avatarUrl}
                isMuted={!professional.isActive}
                className="size-14 shrink-0"
                fallbackClassName="text-lg"
              />
            </span>
          ) : null
        }
        meta={
          // The schedule on this page belongs to one branch: with several floors the ficha
          // has to say which one it is reading.
          professional && showBranchSelector && branch ? (
            <BranchTag names={[branch.name]} />
          ) : null
        }
        badges={
          professional ? <StatusBadge isActive={professional.isActive} /> : null
        }
        actions={
          professional && canEdit && professionalId ? (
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
                <Pencil className="size-4" />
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
            if (isProfessionalDetailTab(value)) changeTab(value)
          }}
          className={PROFESSIONAL_DETAIL_GRID.page}
        >
          <TabsList variant="line">
            <TabsTrigger value="summary">
              <LayoutDashboard />
              {PROFESSIONALS_COPY.tabs.summary}
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings />
              {PROFESSIONALS_COPY.tabs.settings}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="mt-0">
            <div className={PROFESSIONAL_DETAIL_GRID.page}>
              {historyQuery.isLoading ? (
                <KeyFactsCardSkeleton />
              ) : historyQuery.error ? null : (
                <ProfessionalKeyFacts
                  isActive={professional.isActive}
                  todayShift={todayShift}
                  todayLoad={todayLoad}
                  upcoming={upcoming}
                  counts={counts}
                  timeZone={timeZone}
                />
              )}
              <div className={PROFESSIONAL_DETAIL_GRID.columns}>
                <div className={PROFESSIONAL_DETAIL_GRID.column}>
                  {renderAppointments()}
                </div>
                <div className={PROFESSIONAL_DETAIL_GRID.column}>
                  <ProfessionalSideColumn
                    professionalId={professionalId}
                    weeklyHours={weeklyHours}
                    isScheduleLoading={team.isLoading}
                    branchName={
                      showBranchSelector ? (branch?.name ?? null) : null
                    }
                    today={today}
                    services={offeredServices}
                    isServicesLoading={servicesQuery.isLoading}
                    onEditSchedule={
                      canEdit ? () => setIsEditing(true) : undefined
                    }
                    onOpenSettings={() => changeTab('settings')}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <div className={PROFESSIONAL_DETAIL_GRID.settings}>
              <ProfessionalNotificationsSection
                professionalId={professionalId}
              />
              {branch && weeklyHours ? (
                <ProfessionalServiceWindowsSection
                  branchId={branch.id}
                  professionalId={professionalId}
                  baselineHours={weeklyHours}
                />
              ) : null}
            </div>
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
