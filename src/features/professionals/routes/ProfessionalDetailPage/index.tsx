import { Alert, Button, Skeleton } from 'design-system-eduno'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

import { DetailHeader } from '@/components/DetailHeader'
import { DetailSection } from '@/components/DetailSection'
import { StatusBadge } from '@/components/StatusBadge'
import { WeeklySchedule } from '@/components/WeeklySchedule'
import { AppointmentActivitySection } from '@/features/appointments/components/AppointmentActivitySection'
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer'
import { AppointmentHistorySummary } from '@/features/appointments/components/AppointmentHistorySummary'
import type { IAppointment } from '@/features/appointments/types'
import { summarizeAppointmentHistory } from '@/features/appointments/utils/summarizeAppointmentHistory'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { routerManager } from '@/routes'
import { WEEKDAYS } from '@/types/schedule.types'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { formatMoney } from '@/utils/formatMoney'

import { ProfessionalAvatar } from '../../components/ProfessionalAvatar'
import { ProfessionalFormDrawer } from '../../components/ProfessionalFormDrawer'
import { PROFESSIONALS_COPY } from '../../constants'
import { useProfessional, useProfessionalAppointments } from '../../services'

export const ProfessionalDetailPage = () => {
  const { professionalId } = useParams<{ professionalId: string }>()
  const timeZone = useBusinessTimezone()
  const { branch } = useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const professionalQuery = useProfessional({ id: professionalId ?? null })
  const historyQuery = useProfessionalAppointments({
    id: professionalId ?? null
  })
  const servicesQuery = useServices()
  const [isEditing, setIsEditing] = useState(false)
  const [selected, setSelected] = useState<IAppointment | null>(null)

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
  // With nothing closed yet the summary is three zeros, which says less than no section.
  const hasClosedHistory =
    counts.attended + counts.noShow + counts.cancelled > 0

  const professional = professionalQuery.data
  const openDays = branchProfessional
    ? WEEKDAYS.filter(day => branchProfessional.weeklyHours[day] !== null).length
    : 0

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
        meta={
          professional && branchProfessional
            ? PROFESSIONALS_COPY.detail.summary(
                offeredServices.length,
                openDays
              )
            : null
        }
        badges={
          professional ? <StatusBadge isActive={professional.isActive} /> : null
        }
        actions={
          professional && branchProfessional && branch ? (
            <Button onClick={() => setIsEditing(true)}>
              {PROFESSIONALS_COPY.edit}
            </Button>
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
      ) : professionalQuery.isLoading || !professional ? (
        <div className="flex flex-col gap-4" aria-busy="true">
          <span className="sr-only">{PROFESSIONALS_COPY.loadingDetail}</span>
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,44rem)] lg:gap-12">
          <div className="flex flex-col gap-8">
            <DetailSection title={PROFESSIONALS_COPY.detail.schedule}>
              {team.isLoading ? (
                <Skeleton className="h-56 w-full rounded-lg" />
              ) : branchProfessional ? (
                <WeeklySchedule
                  weeklyHours={branchProfessional.weeklyHours}
                  closedLabel={PROFESSIONALS_COPY.detail.closed}
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  {PROFESSIONALS_COPY.detail.noAssignment}
                </p>
              )}
            </DetailSection>

            <DetailSection
              title={PROFESSIONALS_COPY.detail.services}
              count={servicesQuery.isLoading ? undefined : offeredServices.length}
            >
              {servicesQuery.isLoading ? (
                <Skeleton className="h-20 w-full rounded-lg" />
              ) : offeredServices.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {PROFESSIONALS_COPY.detail.noServices}
                </p>
              ) : (
                <ul className="flex flex-col divide-y divide-border">
                  {offeredServices.map(service => (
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

            {historyQuery.isLoading || hasClosedHistory ? (
              <DetailSection title={PROFESSIONALS_COPY.detail.record}>
                <AppointmentHistorySummary
                  counts={counts}
                  isLoading={historyQuery.isLoading}
                />
              </DetailSection>
            ) : null}
          </div>

          <div className="min-w-0">
            {historyQuery.error ? (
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
            ) : (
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
          </div>
        </div>
      )}

      <AppointmentDetailDrawer
        appointment={selected}
        professionals={team.professionals}
        timeZone={timeZone}
        branchId={branch?.id}
        onClose={() => setSelected(null)}
      />

      {isEditing && branchProfessional && branch ? (
        <ProfessionalFormDrawer
          professional={branchProfessional}
          branchId={branch.id}
          onClose={() => setIsEditing(false)}
        />
      ) : null}
    </div>
  )
}
