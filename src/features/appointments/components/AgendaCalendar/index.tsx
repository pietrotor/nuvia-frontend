import { DateTime } from 'luxon'
import { useCallback, useMemo } from 'react'
import {
  Calendar,
  luxonLocalizer,
  type HeaderProps,
  type SlotInfo,
  type ToolbarProps
} from 'react-big-calendar'
import withDragAndDrop, {
  type EventInteractionArgs
} from 'react-big-calendar/lib/addons/dragAndDrop'

import { useStableCallback } from '@/hooks/useStableCallback'
import { cn } from '@/utils/cn'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { AGENDA_COPY, APPOINTMENT_STATUS_META } from '../../constants'
import { AgendaViewEnum, AppointmentActionEnum } from '../../types'
import { availableActions } from '../../utils/availableActions'
import {
  AgendaDayHeader,
  AgendaEntryCard,
  AgendaEntryTooltip,
  AgendaMonthEntryCard,
  AgendaResourceHeader,
  AgendaToolbar
} from './components'
import { AGENDA_MESSAGES, HOUR_HEIGHT_PX } from './constants'
import {
  AgendaEntryKindEnum,
  type IAgendaCalendarProps,
  type IAgendaEntry,
  type IAgendaResource
} from './types'
import {
  agendaHourBounds,
  isWorkingSlot,
  toAgendaEntries,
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
  onProfessionalSelect
}: IAgendaCalendarProps) => {
  const isDayView = view === AgendaViewEnum.DAY
  const showProfessional = !isDayView
  const isMultiColumn = isDayView && professionals.length > 2
  const isDense = isDayView && professionals.length >= DENSE_COLUMN_COUNT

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
  const resources = useMemo<IAgendaResource[] | undefined>(() => {
    if (!isDayView) return undefined

    // One reading of the clock for the whole team: columns should not disagree on "now".
    const now = toBusinessWallClock(new Date(), timeZone)

    return professionals.map(professional => ({
      ...professional,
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

  const eventPropGetter = useCallback((event: IAgendaEntry) => {
    if (event.kind === AgendaEntryKindEnum.SELECTION) {
      return { className: 'agenda-entry agenda-entry--selection' }
    }

    if (event.kind === AgendaEntryKindEnum.BLOCK) {
      return { className: 'agenda-entry agenda-entry--block' }
    }

    const status = event.appointment?.status

    return {
      className: cn(
        'agenda-entry',
        status && APPOINTMENT_STATUS_META[status].event
      )
    }
  }, [])

  const slotPropGetter = useCallback(
    (slot: Date, resourceId?: number | string) =>
      isWorkingSlot(
        professionals,
        slot,
        isDayView ? (resourceId as string | undefined) : undefined
      )
        ? {}
        : { className: 'agenda-slot--off' },
    [professionals, isDayView]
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
      toolbar: (props: ToolbarProps<IAgendaEntry, IAgendaResource>) => (
        <AgendaToolbar {...props} getNow={getNow} />
      ),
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
          onProfessionalSelect={selectProfessional}
        />
      ),
      week: {
        header: (props: HeaderProps) => (
          <AgendaDayHeader {...props} getNow={getNow} />
        )
      },
      month: {
        event: (props: { event: IAgendaEntry }) => (
          <AgendaEntryTooltip event={props.event}>
            <AgendaMonthEntryCard
              event={props.event}
              showProfessional={showProfessional}
            />
          </AgendaEntryTooltip>
        )
      }
    }),
    [getNow, selectProfessional, showProfessional, isDense]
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
      if (!event.appointment) return

      onMove?.({
        appointment: event.appointment,
        start: toDate(start),
        end: toDate(end),
        // Outside the day view there are no columns, so the professional does not change.
        professionalId:
          (resourceId as string | undefined) ??
          event.appointment.professional.id
      })
    },
    [onMove]
  )

  return (
    <div
      className={cn(
        'agenda-calendar relative h-full min-h-0',
        // Drives the hover on free slots: no point offering one where nothing opens.
        onSelectSlot && 'agenda-calendar--selectable',
        isMultiColumn && 'agenda-calendar--multi-column',
        isDense && 'agenda-calendar--dense'
      )}
      // How wide the day has to be to give every professional a column worth reading.
      style={{ ['--agenda-columns' as string]: professionals.length }}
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

      {isMultiColumn && (
        <p className="agenda-scroll-hint pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
          {AGENDA_COPY.scrollColumnsHint(professionals.length)}
        </p>
      )}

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
    </div>
  )
}
