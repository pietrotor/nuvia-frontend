import {
  Alert,
  Button,
  EmptyState,
  Plus,
  Selector
} from 'design-system-eduno'
import { useQueryClient } from '@tanstack/react-query'
import { DateTime } from 'luxon'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { LoadingOverlay } from '@/components/LoadingOverlay'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { cn } from '@/utils/cn'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import {
  AgendaCalendar,
  AgendaFilters,
  AgendaProfessionalOrderSheet,
  AgendaStatusFilter,
  AppointmentDetailDrawer,
  AppointmentFormDrawer,
  ConfirmActionDialog,
  ScheduleBlockDetailDrawer,
  ScheduleBlockFormDrawer,
  SlotChoicePopover
} from '../../components'
import type { IAgendaSlotAnchor } from '../../components'
import {
  AGENDA_COPY,
  AGENDA_QUERY_KEYS,
  APPOINTMENT_ACTION_META,
  DEPOSIT_AT_RISK_MESSAGE
} from '../../constants'
import { useAgendaFilters } from '../../hooks/useAgendaFilters'
import { useAgendaLiveUpdates } from '../../hooks/useAgendaLiveUpdates'
import { useAgendaProfessionalOrder } from '../../hooks/useAgendaProfessionalOrder'
import { useAgendaShortcuts } from '../../hooks/useAgendaShortcuts'
import { useAppointmentMove } from '../../hooks/useAppointmentMove'
import { useAppointment } from '../../services/useAppointment'
import { useAppointments } from '../../services/useAppointments'
import { useScheduleBlocks } from '../../services/useScheduleBlocks'
import {
  AgendaPanelEnum,
  AgendaViewEnum,
  AppointmentActionEnum,
  type IScheduleBlock
} from '../../types'
import { toAgendaPeriodTitle } from '../../utils/toAgendaPeriodTitle'

// The agent books through WhatsApp while the panel is open, so the agenda cannot sit on
// the app-wide `staleTime: Infinity`.
const AGENDA_STALE_TIME_MS = 30_000

// Floor under the event stream, for the case where the connection is alive but deaf: the bus delivers at
// most once, so an event lost while Redis reconnected is never replayed.
const AGENDA_SAFETY_POLL_MS = 5 * 60_000

export const Agenda = () => {
  const queryClient = useQueryClient()
  const timeZone = useBusinessTimezone()
  const {
    date,
    view,
    professionalIds,
    serviceIds,
    statuses,
    apiStatuses,
    appointmentId,
    panel,
    slot,
    range,
    instantRange,
    setDate,
    setView,
    openDay,
    setProfessionalId,
    setProfessionalIds,
    setServiceIds,
    setStatuses,
    setFilters,
    setAppointmentId,
    openSlotChoice,
    openBooking,
    openBlocking,
    closeCreationPanel
  } = useAgendaFilters(timeZone)

  useAgendaLiveUpdates()

  // Hours, and who works them, belong to the location: everything the grid draws is scoped
  // to the branch it is showing. With several floors the selector sits in the header, not
  // inside the filters drawer — it is the room the agenda is looking at, not a facet.
  const {
    branch,
    branches,
    setBranchId,
    showSelector: showBranchSelector,
    isLoading: isBranchLoading,
    error: branchError
  } = useActiveBranch()
  const team = useBranchProfessionals({ branchId: branch?.id ?? null })
  const servicesQuery = useServices()
  const {
    sortProfessionals,
    reorderVisible,
    syncWithProfessionals
  } = useAgendaProfessionalOrder()

  const branchOptions = useMemo(
    () => branches.map(({ id, name }) => ({ value: id, label: name })),
    [branches]
  )

  const appointmentsQuery = useAppointments({
    params: {
      ...range,
      branchId: branch?.id,
      professionalIds:
        professionalIds.length > 0 ? professionalIds : undefined,
      serviceIds: serviceIds.length > 0 ? serviceIds : undefined,
      statuses: apiStatuses
    },
    config: {
      staleTime: AGENDA_STALE_TIME_MS,
      refetchInterval: AGENDA_SAFETY_POLL_MS
    }
  })

  const blocksQuery = useScheduleBlocks({
    params: instantRange,
    config: {
      staleTime: AGENDA_STALE_TIME_MS,
      refetchInterval: AGENDA_SAFETY_POLL_MS
    }
  })

  const activeProfessionals = useMemo(
    () =>
      sortProfessionals(
        team.professionals.filter(professional => professional.isActive)
      ),
    [team.professionals, sortProfessionals]
  )

  useEffect(() => {
    syncWithProfessionals(activeProfessionals.map(professional => professional.id))
  }, [activeProfessionals, syncWithProfessionals])

  const columns = useMemo(
    () =>
      professionalIds.length === 0
        ? activeProfessionals
        : activeProfessionals.filter(professional =>
            professionalIds.includes(professional.id)
          ),
    [activeProfessionals, professionalIds]
  )

  const handleProfessionalReorder = (activeId: string, overId: string) => {
    reorderVisible(
      columns.map(professional => professional.id),
      activeId,
      overId
    )
  }

  const handleTeamReorder = (activeId: string, overId: string) => {
    reorderVisible(
      activeProfessionals.map(professional => professional.id),
      activeId,
      overId
    )
  }

  const activeServices = useMemo(
    () => (servicesQuery.data ?? []).filter(service => service.isActive),
    [servicesQuery.data]
  )

  const move = useAppointmentMove({
    timeZone,
    professionals: activeProfessionals
  })

  // Pixel coordinates are deliberately not URL state: they expire as soon as the page scrolls
  // or resizes. The selected hours and the open creation panel do live in the URL.
  const [slotAnchor, setSlotAnchor] = useState<IAgendaSlotAnchor | null>(null)
  const [selectedBlock, setSelectedBlock] = useState<IScheduleBlock | null>(null)

  const selectedSlot = useMemo(
    () => (slot ? { ...slot, anchor: slotAnchor ?? undefined } : null),
    [slot, slotAnchor]
  )

  const closeCreation = () => {
    setSlotAnchor(null)
    closeCreationPanel()
  }

  const appointments = useMemo(
    () => move.preview(appointmentsQuery.data ?? []),
    [appointmentsQuery.data, move]
  )

  // The detail prefers the copy already on screen and only asks the API when the link
  // points at an appointment outside the range being shown.
  const selectedFromGrid = useMemo(
    () =>
      (appointmentsQuery.data ?? []).find(
        appointment => appointment.id === appointmentId
      ) ?? null,
    [appointmentsQuery.data, appointmentId]
  )

  const selectedQuery = useAppointment({
    id: selectedFromGrid ? null : appointmentId
  })

  const selected = selectedFromGrid ?? selectedQuery.data ?? null

  const hasFailed = Boolean(
    appointmentsQuery.error ||
      blocksQuery.error ||
      team.error ||
      branchError
  )

  // A calendar cannot be faked with grey blocks: they read as appointments that are not
  // there. The grid keeps its own shape and an overlay says it is still filling, but only
  // while there is genuinely nothing to look at — once a range has been seen, navigating
  // back to it keeps the old data on screen under the hairline bar of the calendar.
  const isChromeLoading = isBranchLoading || team.isLoading
  const isFirstLoad = isChromeLoading || appointmentsQuery.isLoading

  const showEmptyPeriod =
    !appointmentsQuery.isLoading &&
    !hasFailed &&
    activeProfessionals.length > 0 &&
    appointments.length === 0

  const handleRetry = () => {
    for (const key of AGENDA_QUERY_KEYS) {
      void queryClient.invalidateQueries({ queryKey: key })
    }
    void queryClient.invalidateQueries({ queryKey: ['branches'] })
    void queryClient.invalidateQueries({ queryKey: ['professionals'] })
  }

  /* Walking the week from the keyboard, for whoever has a hand on the phone. Off while the
   * grid has nothing to walk through, so the keys do not move a screen that is still
   * loading or showing an error. */
  useAgendaShortcuts({
    date,
    view,
    timeZone,
    isEnabled: !isFirstLoad && !hasFailed,
    onDateChange: setDate,
    onViewChange: setView,
    onNewAppointment: openBooking
  })

  /* What the grid is showing, for whoever is not looking at it. Changing the day repaints
   * everything and says nothing, so the period and how full it is are announced together. */
  const periodTitle = toAgendaPeriodTitle({ date, view })
  const announcement = appointmentsQuery.isFetching
    ? AGENDA_COPY.loadingCount
    : AGENDA_COPY.showing(periodTitle, appointments.length)

  /* Column order only exists in the day view, where the columns do. Offering it over a
   * month grid is a control that cannot do anything. */
  const canOrderColumns =
    view === AgendaViewEnum.DAY && activeProfessionals.length >= 2

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-3 sm:gap-4 sm:p-4 md:p-0">
      {/* Two zones, and this is the first: what is being looked at. The bar inside the
        * calendar owns *when*. Everything that used to sit on a row of its own — the legend,
        * the two loose buttons — is a control here now, so the grid starts one row higher. */}
      <header className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {AGENDA_COPY.title}
            </h1>
            <p aria-hidden className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {appointmentsQuery.isLoading
                ? AGENDA_COPY.loadingCount
                : AGENDA_COPY.count(appointments.length)}
            </p>
            {/* Changing the day repaints the whole grid and says nothing out loud. The
              * period travels with the count because "3 citas" on its own does not tell
              * you which day answered. */}
            <p role="status" aria-live="polite" className="sr-only">
              {announcement}
            </p>
          </div>

          {/* Beside the title on a phone, where a row is expensive; back with the rest of
            * the controls once there is room for one line. */}
          <Button
            onClick={() => openBooking()}
            className="h-11 shrink-0 sm:h-10 xl:hidden"
          >
            <Plus className="size-4" />
            {AGENDA_COPY.newAppointment}
          </Button>
        </div>

        {/* Wraps instead of scrolling: a control that slid off the edge of a strip is a
          * control a person who is not used to software will never find. */}
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {showBranchSelector && branch ? (
            <div className="w-[11rem] shrink-0 sm:w-[13rem]">
              <Selector
                options={branchOptions}
                value={branch.id}
                onValueChange={setBranchId}
                placeholder={AGENDA_COPY.branchPlaceholder}
                aria-label={AGENDA_COPY.branchAriaLabel}
              />
            </div>
          ) : null}

          <AgendaStatusFilter
            statuses={statuses}
            onStatusesChange={setStatuses}
          />

          <AgendaFilters
            professionals={activeProfessionals}
            services={activeServices}
            professionalIds={professionalIds}
            serviceIds={serviceIds}
            onProfessionalIdsChange={setProfessionalIds}
            onServiceIdsChange={setServiceIds}
            onApply={({
              professionalIds: nextProfessionalIds,
              serviceIds: nextServiceIds
            }) =>
              setFilters({
                professionalIds: nextProfessionalIds,
                serviceIds: nextServiceIds,
                statuses
              })
            }
          />

          {canOrderColumns && (
            <AgendaProfessionalOrderSheet
              professionals={activeProfessionals}
              onReorder={handleTeamReorder}
            />
          )}

          <Button
            onClick={() => openBooking()}
            className="hidden h-10 shrink-0 xl:inline-flex"
          >
            <Plus className="size-4" />
            {AGENDA_COPY.newAppointment}
          </Button>
        </div>
      </header>

      {hasFailed && (
        <Alert
          variant="destructive"
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <span>{AGENDA_COPY.loadError}</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRetry}
          >
            {AGENDA_COPY.retry}
          </Button>
        </Alert>
      )}

      {move.depositAtRisk && (
        <Alert variant="destructive">{DEPOSIT_AT_RISK_MESSAGE}</Alert>
      )}

      {/* One surface, drawn by its shadow. The hairline rides inside it, so the grid is not
        * fenced in by a solid line on top of the one under the bar and the one under the
        * column names. */}
      <section
        aria-label={AGENDA_COPY.gridRegion}
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-card shadow-surface"
      >
        {isChromeLoading ? null : activeProfessionals.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              title={AGENDA_COPY.emptyTeamTitle}
              description={AGENDA_COPY.emptyTeamDescription}
              action={
                <Button asChild>
                  <Link to={resolveRoutePath(AppRoutesEnum.PROFESSIONALS)}>
                    {AGENDA_COPY.emptyTeamAction}
                  </Link>
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <AgendaCalendar
              appointments={appointments}
              overviewAppointments={appointmentsQuery.data ?? []}
              services={activeServices}
              professionals={columns}
              blocks={blocksQuery.data ?? []}
              timeZone={timeZone}
              date={date}
              view={view}
              isLoading={appointmentsQuery.isFetching && !isFirstLoad}
              onDateChange={setDate}
              onViewChange={setView}
              onOpenDay={openDay}
              onSelectAppointment={appointment =>
                setAppointmentId(appointment.id)
              }
              onMove={move.start}
              onMoveBlocked={move.reject}
              onSelectBlock={setSelectedBlock}
              onSelectSlot={nextSlot => {
                setSlotAnchor(nextSlot.anchor ?? null)
                openSlotChoice(nextSlot)
              }}
              selection={selectedSlot}
              onProfessionalSelect={setProfessionalId}
              onProfessionalReorder={handleProfessionalReorder}
            />

            {showEmptyPeriod && (
              <div
                className={cn(
                  'pointer-events-none absolute inset-x-0 bottom-0 z-10',
                  'flex justify-center px-4 pb-6 pt-16',
                  'bg-gradient-to-t from-card via-card/90 to-transparent'
                )}
              >
                <div className="pointer-events-auto max-w-sm">
                  <EmptyState
                    title={AGENDA_COPY.emptyAppointmentsTitle}
                    description={AGENDA_COPY.emptyAppointments}
                    action={
                      <Button size="sm" onClick={() => openBooking()}>
                        <Plus className="size-4" />
                        {AGENDA_COPY.emptyAppointmentsAction}
                      </Button>
                    }
                  />
                </div>
              </div>
            )}
          </>
        )}

        {isFirstLoad && !hasFailed && (
          <LoadingOverlay message={AGENDA_COPY.loadingCount} />
        )}
      </section>

      <ConfirmActionDialog
        isOpen={Boolean(move.question)}
        question={move.question ?? ''}
        confirmLabel={
          APPOINTMENT_ACTION_META[AppointmentActionEnum.RESCHEDULE]
            .confirmLabel
        }
        variant={
          APPOINTMENT_ACTION_META[AppointmentActionEnum.RESCHEDULE].variant
        }
        isPending={move.isPending}
        onConfirm={move.confirm}
        onClose={move.dismiss}
      />

      {panel === AgendaPanelEnum.SLOT_CHOICE && selectedSlot && (
        <SlotChoicePopover
          when={`${DateTime.fromJSDate(selectedSlot.start)
            .setLocale('es')
            .toFormat("ccc d 'de' LLLL, HH:mm")} – ${DateTime.fromJSDate(
            selectedSlot.end
          ).toFormat('HH:mm')}`}
          anchor={selectedSlot.anchor}
          onChooseAppointment={() => openBooking(selectedSlot)}
          onChooseBlock={() => openBlocking(selectedSlot)}
          onClose={closeCreation}
        />
      )}

      {panel === AgendaPanelEnum.BOOKING && (
        <AppointmentFormDrawer
          services={activeServices}
          professionals={activeProfessionals}
          timeZone={timeZone}
          branchId={branch?.id}
          origin={{
            date: selectedSlot?.start ?? date,
            professionalId: selectedSlot?.professionalId,
            startsAt: selectedSlot?.start,
            lockSlot: Boolean(
              selectedSlot?.professionalId && selectedSlot?.start
            )
          }}
          onClose={closeCreation}
        />
      )}

      {panel === AgendaPanelEnum.BLOCKING && selectedSlot && (
        <ScheduleBlockFormDrawer
          professionals={activeProfessionals}
          timeZone={timeZone}
          origin={selectedSlot}
          onClose={closeCreation}
        />
      )}

      {selectedBlock && (
        <ScheduleBlockDetailDrawer
          block={selectedBlock}
          timeZone={timeZone}
          onClose={() => setSelectedBlock(null)}
        />
      )}

      <AppointmentDetailDrawer
        appointment={selected}
        professionals={activeProfessionals}
        services={activeServices}
        timeZone={timeZone}
        branchId={branch?.id}
        isLoading={Boolean(appointmentId) && selectedQuery.isLoading}
        onClose={() => setAppointmentId(null)}
      />
    </div>
  )
}
