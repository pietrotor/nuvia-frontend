import { Alert, Button, EmptyState, Plus, Tooltip } from 'design-system-eduno'
import { useQueryClient } from '@tanstack/react-query'
import { DateTime } from 'luxon'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { BranchSelector } from '@/components/BranchSelector'
import { LoadingOverlay } from '@/components/LoadingOverlay'
import { useActiveBranch, useBranchProfessionals } from '@/features/branches'
import { useServices } from '@/features/services'
import { useBusinessTimezone } from '@/hooks/useBusinessTimezone'
import { cn } from '@/utils/cn'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'

import {
  AgendaBar,
  AgendaCalendar,
  AgendaFilters,
  AgendaProfessionalOrderSheet,
  AgendaStatusFilter,
  AppointmentDetailDrawer,
  AppointmentFormDrawer,
  MoveAppointmentDialog,
  ScheduleBlockDetailDrawer,
  ScheduleBlockFormDrawer,
  SlotChoicePopover
} from '../../components'
import type { IAgendaSlotAnchor } from '../../components'
import {
  AGENDA_COPY,
  AGENDA_QUERY_KEYS,
  DEPOSIT_AT_RISK_MESSAGE
} from '../../constants'
import { TOOLTIP_DELAY_MS } from '../../components/AgendaCalendar/constants'
import { useAgendaFilters } from '../../hooks/useAgendaFilters'
import { useAgendaLiveUpdates } from '../../hooks/useAgendaLiveUpdates'
import { useAgendaProfessionalOrder } from '../../hooks/useAgendaProfessionalOrder'
import {
  AGENDA_SHORTCUT_KEYS,
  useAgendaShortcuts
} from '../../hooks/useAgendaShortcuts'
import { useAppointmentMove } from '../../hooks/useAppointmentMove'
import { useAppointment } from '../../services/useAppointment'
import { useAppointments } from '../../services/useAppointments'
import { useScheduleBlocks } from '../../services/useScheduleBlocks'
import {
  AgendaPanelEnum,
  AgendaViewEnum,
  type IScheduleBlock
} from '../../types'
import { toAgendaPeriodTitle } from '../../utils/toAgendaPeriodTitle'
import { filterProfessionalsByServices } from '../../utils/filterProfessionalsByServices'
import { toSlotConflict } from '../../utils/toSlotConflict'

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

  const activeProfessionals = useMemo(
    () =>
      sortProfessionals(
        team.professionals.filter(professional => professional.isActive)
      ),
    [team.professionals, sortProfessionals]
  )

  const activeServices = useMemo(
    () => (servicesQuery.data ?? []).filter(service => service.isActive),
    [servicesQuery.data]
  )

  useEffect(() => {
    syncWithProfessionals(activeProfessionals.map(professional => professional.id))
  }, [activeProfessionals, syncWithProfessionals])

  // Service focus narrows who has a column (who can perform it). It does not hide their
  // other appointments — occupancy stays on the grid so empty slots stay truthful.
  const columns = useMemo(() => {
    const byProfessional =
      professionalIds.length === 0
        ? activeProfessionals
        : activeProfessionals.filter(professional =>
            professionalIds.includes(professional.id)
          )

    return filterProfessionalsByServices({
      professionals: byProfessional,
      services: activeServices,
      serviceIds
    })
  }, [activeProfessionals, professionalIds, activeServices, serviceIds])

  // Scope the list to visible columns when any column filter is on. Empty columns with a
  // filter active mean nobody matches — leave professionalIds unset and show an empty grid
  // rather than an unrestricted IN that the API treats as "no filter".
  const apiProfessionalIds = useMemo(() => {
    if (professionalIds.length === 0 && serviceIds.length === 0) return undefined
    if (columns.length === 0) return undefined

    return columns.map(professional => professional.id)
  }, [professionalIds, serviceIds, columns])

  const appointmentsQuery = useAppointments({
    params: {
      ...range,
      branchId: branch?.id,
      professionalIds: apiProfessionalIds,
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

  const appointments = useMemo(() => {
    const previewed = move.preview(appointmentsQuery.data ?? [])

    // When a column filter is on but nobody matched, the API was left unrestricted — keep
    // the grid empty so week/month do not paint other people's occupancy.
    if (
      (professionalIds.length > 0 || serviceIds.length > 0) &&
      columns.length === 0
    ) {
      return []
    }

    return previewed
  }, [
    appointmentsQuery.data,
    move,
    professionalIds.length,
    serviceIds.length,
    columns.length
  ])

  /* What already holds the stretch being decided on, read from the same data the grid is
   * drawing so the choice on screen never contradicts the cards behind it. Computed here
   * and not carried in the selection because the picked hours live in the URL: reloading
   * the page has to reach the same answer. */
  const slotConflict = useMemo(
    () =>
      selectedSlot
        ? toSlotConflict({
            appointments,
            blocks: blocksQuery.data ?? [],
            start: selectedSlot.start,
            end: selectedSlot.end,
            professionalId: selectedSlot.professionalId,
            timeZone
          })
        : null,
    [selectedSlot, appointments, blocksQuery.data, timeZone]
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
    <div className="flex h-full min-h-0 flex-col gap-2 p-2 sm:gap-4 sm:p-4 md:p-0">
      {/* The word "Agenda" is already lit up in the sidebar, and on a calendar the title is
        * the day being shown. Keeping it visible cost a whole row above the grid for
        * something nobody reads twice; it stays for whoever is listening instead of
        * looking. */}
      <h1 className="sr-only">{AGENDA_COPY.title}</h1>

      {/* Changing the day repaints the whole grid and says nothing out loud. The period
        * travels with the count because "3 citas" on its own does not tell you which day
        * answered. */}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <AgendaBar
        date={date}
        view={view}
        timeZone={timeZone}
        summary={
          appointmentsQuery.isLoading
            ? AGENDA_COPY.loadingCount
            : AGENDA_COPY.count(appointments.length)
        }
        onDateChange={setDate}
        onViewChange={setView}
        context={
          showBranchSelector && branch ? (
            <BranchSelector
              branches={branches}
              value={branch.id}
              onChange={branchId => branchId && setBranchId(branchId)}
              placeholder={AGENDA_COPY.branchPlaceholder}
              ariaLabel={AGENDA_COPY.branchAriaLabel}
              className="w-[8.5rem] shrink-0 sm:w-[10.5rem]"
            />
          ) : null
        }
        filters={
          /* These controls only change what remains visible. The branch is context and
           * column order is layout, so neither belongs in this group. */
          <>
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
          </>
        }
        layout={
          canOrderColumns ? (
            <AgendaProfessionalOrderSheet
              professionals={activeProfessionals}
              onReorder={handleTeamReorder}
            />
          ) : null
        }
        action={
          <Tooltip
            content={AGENDA_COPY.withShortcut(
              AGENDA_COPY.newAppointment,
              AGENDA_SHORTCUT_KEYS.newAppointment
            )}
            delayDuration={TOOLTIP_DELAY_MS}
          >
            <Button
              onClick={() => openBooking()}
              className="h-11 w-full min-w-0 sm:h-10 sm:w-auto"
            >
              <Plus className="size-4" />
              {AGENDA_COPY.newAppointment}
            </Button>
          </Tooltip>
        }
      />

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

      {/* One surface, drawn by depth alone. The grid already carries a line under the bar,
        * another under the names and one per hour: a frame around all of them turns the
        * agenda into a box instead of the page. */}
      <section
        aria-label={AGENDA_COPY.gridRegion}
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-card shadow-panel"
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
              focusServiceIds={serviceIds}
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

      <MoveAppointmentDialog
        summary={move.summary}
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
          conflict={slotConflict}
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
            ),
            serviceId: serviceIds.length === 1 ? serviceIds[0] : undefined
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
