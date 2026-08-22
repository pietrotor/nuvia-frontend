import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core'
import {
  horizontalListSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates
} from '@dnd-kit/sortable'
import { DateTime } from 'luxon'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Calendar,
  luxonLocalizer,
  type DateHeaderProps,
  type HeaderProps,
  type SlotInfo
} from 'react-big-calendar'
import withDragAndDrop, {
  type EventInteractionArgs,
  type OnDragStartArgs
} from 'react-big-calendar/lib/addons/dragAndDrop'

import { useStableCallback } from '@/hooks/useStableCallback'
import { cn } from '@/utils/cn'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { AGENDA_COPY, APPOINTMENT_STATUS_META } from '../../constants'
import {
  AgendaViewEnum,
  AppointmentActionEnum,
  type IAppointment
} from '../../types'
import { availableActions } from '../../utils/availableActions'
import { canPerformService } from '../../utils/canPerformService'
import { isServiceFocusDimmed } from '../../utils/isServiceFocusDimmed'
import {
  AgendaDayHeader,
  AgendaEntryCard,
  AgendaEntryTooltip,
  AgendaMonthDayCell,
  AgendaResourceHeader
} from './components'
import {
  AGENDA_MESSAGES,
  COLUMN_DRAG_DELAY_MS,
  COLUMN_DRAG_TOLERANCE_PX,
  HOUR_HEIGHT_PX
} from './constants'
import {
  AgendaEntryKindEnum,
  type IAgendaCalendarProps,
  type IAgendaEntry,
  type IAgendaResource
} from './types'
import {
  agendaHourBounds,
  isWorkingSlot,
  MoveDecisionEnum,
  toAgendaEntries,
  toColumnLabels,
  toMonthLoad,
  toMoveDecision,
  toProfessionalPreview,
  toSlotAnchor
} from './utils'

// Monday first: a week that starts on Sunday reads wrong in Bolivia.
const localizer = luxonLocalizer(DateTime, { firstDayOfWeek: 1 })

const DraggableCalendar = withDragAndDrop<IAgendaEntry, IAgendaResource>(
  Calendar
)

const toDate = (value: Date | string): Date =>
  value instanceof Date ? value : new Date(value)

const AGENDA_FORMATS = {
  timeGutterFormat: 'HH:mm',
  eventTimeRangeFormat: () => '',
  selectRangeFormat: ({ start, end }: { start: Date; end: Date }) =>
    `${DateTime.fromJSDate(start).toFormat('HH:mm')} – ${DateTime.fromJSDate(end).toFormat('HH:mm')}`,
  dayRangeHeaderFormat: () => '',
  monthHeaderFormat: () => '',
  // Titles the "+N más" overlay. The toolbar already says which day is on screen.
  dayHeaderFormat: (date: Date) =>
    DateTime.fromJSDate(date).setLocale('es').toFormat("cccc d 'de' LLLL"),
  weekdayFormat: (date: Date) =>
    DateTime.fromJSDate(date).setLocale('es').toFormat('ccc')
}

/**
 * The only place in the app that knows a calendar library exists. It speaks the domain
 * (appointments, professionals, blocks) and renders hours in the timezone of the
 * business, so swapping the library means rewriting this folder and nothing else.
 */
/* From here on the columns no longer fit on a wide screen: names and cards give up what
 * they can spare, and the grid says it scrolls. */
const DENSE_COLUMN_COUNT = 8

export const AgendaCalendar = ({
  appointments,
  overviewAppointments = appointments,
  professionals,
  services = [],
  focusServiceIds = [],
  blocks,
  timeZone,
  date,
  view,
  isLoading = false,
  onDateChange,
  onViewChange,
  onOpenDay,
  onSelectAppointment,
  onSelectBlock,
  onSelectSlot,
  selection = null,
  onMove,
  onMoveBlocked,
  onProfessionalSelect,
  onProfessionalReorder
}: IAgendaCalendarProps) => {
  const isDayView = view === AgendaViewEnum.DAY
  const showProfessional = !isDayView
  const isMultiColumn = isDayView && professionals.length > 2
  const isDense = isDayView && professionals.length >= DENSE_COLUMN_COUNT
  const canReorderColumns =
    isDayView &&
    Boolean(onProfessionalReorder) &&
    professionals.length >= 2

  /* A finger holds the header to pick the column up, and swiping it still scrolls the day:
   * the delay is what tells the two apart, so touch reorders in place instead of having to
   * find the sheet. */
  const columnSensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: COLUMN_DRAG_TOLERANCE_PX }
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: COLUMN_DRAG_DELAY_MS,
        tolerance: COLUMN_DRAG_TOLERANCE_PX
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  /* While a column is being dragged, dnd-kit translates the headers to preview the swap.
   * Each name lives inside an `.rbc-header` cell that clips its overflow, so the shifted
   * content would vanish as it crosses into the neighbour cell. The flag lifts that
   * clipping for the duration of the drag only. */
  const [isReordering, setIsReordering] = useState(false)

  const handleColumnDragStart = useCallback(() => {
    setIsReordering(true)
  }, [])

  const handleColumnDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      setIsReordering(false)
      if (!over || active.id === over.id) return
      onProfessionalReorder?.(String(active.id), String(over.id))
    },
    [onProfessionalReorder]
  )

  const handleColumnDragCancel = useCallback(() => {
    setIsReordering(false)
  }, [])

  /* The appointment currently in the air, so the columns that cannot take it can say so
   * before it is dropped. Only a move: stretching a card never changes whose column it is
   * in. */
  const [movingAppointment, setMovingAppointment] =
    useState<IAppointment | null>(null)

  const handleEntryDragStart = useCallback(
    ({ event, action }: OnDragStartArgs<IAgendaEntry>) =>
      setMovingAppointment(
        action === 'move' ? (event.appointment ?? null) : null
      ),
    []
  )

  /* The library says when a drag begins and only reports the ones that land, so releasing
   * anywhere is what ends this. The drop itself is validated from its own arguments, so
   * clearing here can never let an invalid move through. */
  useEffect(() => {
    if (!movingAppointment) return

    const stop = () => setMovingAppointment(null)

    window.addEventListener('mouseup', stop)
    window.addEventListener('touchend', stop)
    window.addEventListener('dragend', stop)

    return () => {
      window.removeEventListener('mouseup', stop)
      window.removeEventListener('touchend', stop)
      window.removeEventListener('dragend', stop)
    }
  }, [movingAppointment])

  const blockedProfessionalIds = useMemo(() => {
    if (!isDayView || !movingAppointment) return null

    const ids = professionals
      .filter(
        ({ id }) =>
          !canPerformService({
            services,
            serviceId: movingAppointment.service.id,
            professionalId: id
          })
      )
      .map(({ id }) => id)

    return ids.length > 0 ? new Set(ids) : null
  }, [isDayView, movingAppointment, professionals, services])

  const events = useMemo(
    () =>
      toAgendaEntries({
        appointments,
        blocks,
        professionals,
        timeZone,
        nominalDuration: view === AgendaViewEnum.MONTH,
        expandBusinessBlocks: isDayView
      }),
    [appointments, blocks, professionals, timeZone, view, isDayView]
  )

  /* Drawn as a background event so the library places it with the same maths it uses for
   * appointments: the tint covers exactly the half hours that were picked, in the column
   * they were picked in, instead of wherever the pointer happened to travel. */
  const backgroundEvents = useMemo<IAgendaEntry[]>(() => {
    if (!selection) return []

    return [
      {
        id: 'agenda-selection',
        title: `${DateTime.fromJSDate(selection.start).toFormat('HH:mm')} – ${DateTime.fromJSDate(selection.end).toFormat('HH:mm')}`,
        start: selection.start,
        end: selection.end,
        kind: AgendaEntryKindEnum.SELECTION,
        resourceId: selection.professionalId ?? ''
      }
    ]
  }, [selection])

  /* The columns of the day, each carrying the snapshot its header shows. Built here, and
   * not inside the header, because everything it is made of — the day, the catalogue, the
   * appointments — changes constantly, and a header that took them as props would be a new
   * component on every change. */
  const previews = useMemo(() => {
    if (!isDayView) return null

    // One reading of the clock for the whole team: columns should not disagree on "now".
    const now = toBusinessWallClock(new Date(), timeZone)
    const columnLabels = toColumnLabels(
      professionals.map(professional => professional.name)
    )

    return professionals.map((professional, index) => ({
      ...professional,
      columnLabel: columnLabels[index],
      preview: toProfessionalPreview({
        professional,
        services,
        appointments: overviewAppointments,
        date,
        now,
        timeZone
      })
    }))
  }, [isDayView, professionals, services, overviewAppointments, date, timeZone])

  /* Kept apart from the previews so that picking up a card only recomputes who may take
   * it, and not the whole snapshot every header is showing. */
  const resources = useMemo<IAgendaResource[] | undefined>(
    () =>
      previews?.map(professional => ({
        ...professional,
        isBlocked: blockedProfessionalIds?.has(professional.id) ?? false
      })),
    [previews, blockedProfessionalIds]
  )

  const { min, max } = useMemo(
    () => agendaHourBounds(professionals),
    [professionals]
  )

  // "Now" belongs to the business, not to the device: it drives the red current-time
  // line and which day counts as today.
  const getNow = useCallback(
    () => toBusinessWallClock(new Date(), timeZone),
    [timeZone]
  )

  // Opens the grid one hour before now instead of at opening time: what happens next is
  // what the person looking at the screen came for.
  const scrollToTime = useMemo(() => {
    const now = toBusinessWallClock(new Date(), timeZone)
    now.setHours(Math.max(now.getHours() - 1, min.getHours()), 0, 0, 0)

    return now
  }, [timeZone, min])

  const eventPropGetter = useCallback(
    (event: IAgendaEntry) => {
      if (event.kind === AgendaEntryKindEnum.SELECTION) {
        return { className: 'agenda-entry agenda-entry--selection' }
      }

      if (event.kind === AgendaEntryKindEnum.BLOCK) {
        return { className: 'agenda-entry agenda-entry--block' }
      }

      const status = event.appointment?.status
      const outOfFocus =
        event.appointment != null &&
        isServiceFocusDimmed({
          serviceId: event.appointment.service.id,
          focusServiceIds
        })

      return {
        className: cn(
          'agenda-entry',
          status && APPOINTMENT_STATUS_META[status].event,
          outOfFocus && 'agenda-entry--out-of-focus'
        )
      }
    },
    [focusServiceIds]
  )

  const slotPropGetter = useCallback(
    (slot: Date, resourceId?: number | string) => {
      const professionalId = isDayView
        ? (resourceId as string | undefined)
        : undefined

      const className = cn(
        !isWorkingSlot(professionals, slot, professionalId) &&
          'agenda-slot--off',
        professionalId &&
          blockedProfessionalIds?.has(professionalId) &&
          'agenda-slot--blocked'
      )

      return className ? { className } : {}
    },
    [professionals, isDayView, blockedProfessionalIds]
  )

  const dayPropGetter = useCallback(
    (day: Date) =>
      DateTime.fromJSDate(day).hasSame(DateTime.fromJSDate(getNow()), 'day')
        ? { className: 'agenda-day--today' }
        : {},
    [getNow]
  )

  const handleSelectEvent = useCallback(
    (event: IAgendaEntry) => {
      if (event.appointment) onSelectAppointment(event.appointment)
      else if (event.block) onSelectBlock?.(event.block)
    },
    [onSelectAppointment, onSelectBlock]
  )

  /* How full every day of the month is. Null outside the month view, which is what keeps
   * it out of the identity of `components` below on the screen where that identity is
   * expensive: in the month there are no resource headers to remount, so recomputing the
   * cells when the data changes costs a repaint of a static grid and nothing else. */
  const monthLoad = useMemo(
    () =>
      view === AgendaViewEnum.MONTH
        ? toMonthLoad({ appointments, timeZone })
        : null,
    [view, appointments, timeZone]
  )

  /* The library only hands its own props to these, so whatever else they need has to be
   * closed over here. Which makes the identity of this object load-bearing: a new function
   * is a new component type, and the grid drops everything it had mounted — the picture of
   * every professional included. Nothing that changes while looking around the agenda may
   * end up in these dependencies; what does change travels as data, in `resources` and in
   * the events. */
  const selectProfessional = useStableCallback((professionalId: string) =>
    onProfessionalSelect?.(professionalId)
  )

  const components = useMemo(
    () => ({
      event: (props: { event: IAgendaEntry }) => (
        <AgendaEntryTooltip event={props.event}>
          <AgendaEntryCard
            event={props.event}
            showProfessional={showProfessional}
            isDense={isDense}
          />
        </AgendaEntryTooltip>
      ),
      resourceHeader: (props: { resource: IAgendaResource }) => (
        <AgendaResourceHeader
          resource={props.resource}
          isDense={isDense}
          sortable={canReorderColumns}
          onProfessionalSelect={selectProfessional}
        />
      ),
      week: {
        header: (props: HeaderProps) => (
          <AgendaDayHeader {...props} getNow={getNow} />
        )
      },
      month: {
        dateHeader: ({ label, date: day, isOffRange, onDrillDown }: DateHeaderProps) => (
          <AgendaMonthDayCell
            label={label}
            date={day}
            isOffRange={isOffRange}
            isToday={DateTime.fromJSDate(day).hasSame(
              DateTime.fromJSDate(getNow()),
              'day'
            )}
            load={monthLoad?.get(DateTime.fromJSDate(day).toISODate() ?? '')}
            onOpenDay={onDrillDown}
          />
        )
      }
    }),
    [
      getNow,
      selectProfessional,
      showProfessional,
      isDense,
      canReorderColumns,
      monthLoad
    ]
  )

  const handleDrillDown = useCallback(
    (day: Date) => onOpenDay?.(day),
    [onOpenDay]
  )

  const handleSelectSlot = useCallback(
    ({ start, end, resourceId, bounds, box }: SlotInfo) => {
      // A month cell carries a day and no hour, so picking one means "show me this
      // day", not "book at midnight". Creating from the month goes through the button.
      if (view === AgendaViewEnum.MONTH) {
        onOpenDay?.(start)
        return
      }

      onSelectSlot?.({
        start,
        end,
        professionalId: resourceId as string | undefined,
        anchor: toSlotAnchor({ bounds, box })
      })
    },
    [view, onOpenDay, onSelectSlot]
  )

  // Only a live appointment can be dragged: blocks are moved from their own drawer, and a
  // cancelled or attended one is history that should not shift under the cursor.
  const isDraggable = useCallback(
    (event: IAgendaEntry) =>
      Boolean(
        onMove &&
          event.appointment &&
          availableActions(event.appointment.status).includes(
            AppointmentActionEnum.RESCHEDULE
          )
      ),
    [onMove]
  )

  const handleEventDrop = useCallback(
    ({ event, start, end, resourceId }: EventInteractionArgs<IAgendaEntry>) => {
      const decision = toMoveDecision({
        event,
        start: toDate(start),
        end: toDate(end),
        resourceId: resourceId as string | undefined,
        services
      })

      if (!decision) return

      if (decision.kind === MoveDecisionEnum.BLOCKED) {
        onMoveBlocked?.(decision.blocked)
        return
      }

      onMove?.(decision.move)
    },
    [onMove, onMoveBlocked, services]
  )

  const calendar = (
      <DraggableCalendar
        localizer={localizer}
        culture="es"
        messages={AGENDA_MESSAGES}
        formats={AGENDA_FORMATS}
        events={events}
        backgroundEvents={backgroundEvents}
        date={date}
        view={view}
        views={[AgendaViewEnum.DAY, AgendaViewEnum.WEEK, AgendaViewEnum.MONTH]}
        /* The day and the view are chosen in `AgendaBar`, above the card, together with
         * the filters. The library keeps drawing the grid and nothing else. */
        toolbar={false}
        onNavigate={onDateChange}
        onView={nextView => onViewChange(nextView as AgendaViewEnum)}
        /* The day number is already a button in the library; taking over the drill-down
         * is what keeps the jump from being split into a date change and a view change
         * that fight each other. */
        onDrillDown={handleDrillDown}
        getNow={getNow}
        min={min}
        max={max}
        scrollToTime={scrollToTime}
        step={30}
        timeslots={2}
        /* In the day view each column is one professional, so concurrent cards are rare
         * and splitting the width is exact. In the week view the whole team shares a
         * column, and splitting it three ways leaves cards too narrow to read: letting
         * them overlap keeps the front one legible. */
        dayLayoutAlgorithm={isDayView ? 'no-overlap' : 'overlap'}
        popup
        /* The library titles every card, and the browser tooltip that comes with it says
         * less than the preview on hover and arrives after it. */
        tooltipAccessor={null}
        selectable={Boolean(onSelectSlot)}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        /* Staff may stretch or shrink a live appointment; the catalog is only the
         * default length. Terminal statuses stay fixed. */
        resizable
        resizableAccessor={isDraggable}
        draggableAccessor={isDraggable}
        onDragStart={handleEntryDragStart}
        onEventDrop={handleEventDrop}
        onEventResize={handleEventDrop}
        resources={resources}
        resourceIdAccessor="id"
        resourceTitleAccessor="name"
        eventPropGetter={eventPropGetter}
        slotPropGetter={slotPropGetter}
        dayPropGetter={dayPropGetter}
        components={components}
        style={{
          height: '100%',
          ['--agenda-hour-height' as string]: `${HOUR_HEIGHT_PX}px`
        }}
      />
  )

  return (
    <div
      className={cn(
        'agenda-calendar relative h-full min-h-0',
        // Drives the hover on free slots: no point offering one where nothing opens.
        onSelectSlot && 'agenda-calendar--selectable',
        isMultiColumn && 'agenda-calendar--multi-column',
        isDense && 'agenda-calendar--dense',
        isReordering && 'agenda-calendar--reordering',
        blockedProfessionalIds && 'agenda-calendar--moving'
      )}
    >
      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-x-0 top-0 z-30 h-1 overflow-hidden bg-primary/15"
        >
          <span className="block h-full w-1/3 animate-[agenda-loading_1.2s_ease-in-out_infinite] bg-primary" />
          <span className="sr-only">{AGENDA_COPY.loadingStatus}</span>
        </div>
      )}

      {/* The hatching over the closed columns needs one line to be read as a rule and not
        * as a glitch. Floats, so picking up a card never moves the grid under it. */}
      {movingAppointment && blockedProfessionalIds && (
        <p className="pointer-events-none absolute left-1/2 top-2 z-30 -translate-x-1/2 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
          {AGENDA_COPY.dragBlockedHint(movingAppointment.service.name)}
        </p>
      )}

      {canReorderColumns ? (
        <DndContext
          sensors={columnSensors}
          collisionDetection={closestCenter}
          onDragStart={handleColumnDragStart}
          onDragEnd={handleColumnDragEnd}
          onDragCancel={handleColumnDragCancel}
        >
          <SortableContext
            items={professionals.map(professional => professional.id)}
            strategy={horizontalListSortingStrategy}
          >
            {calendar}
          </SortableContext>
        </DndContext>
      ) : (
        calendar
      )}
    </div>
  )
}
