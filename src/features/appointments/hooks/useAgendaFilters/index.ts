import { DateTime } from 'luxon'
import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { toBusinessWallClock } from '@/utils/toBusinessWallClock'
import { toIsoDay } from '@/utils/toIsoDay'

import type { IAgendaSlotSelection } from '../../components/AgendaCalendar/types'
import { RELEASED_SLOT_STATUSES } from '../../constants'
import {
  AgendaPanelEnum,
  AgendaViewEnum,
  AppointmentStatusEnum,
  type IAgendaFilterValues
} from '../../types'

const SLOT_DATE_TIME_FORMAT = "yyyy-MM-dd'T'HH:mm"

const CREATION_PANELS = [
  AgendaPanelEnum.SLOT_CHOICE,
  AgendaPanelEnum.BOOKING,
  AgendaPanelEnum.BLOCKING
] as const

type TAgendaCreationPanel = (typeof CREATION_PANELS)[number]

const CLEAR_CREATION_PARAMS = {
  panel: null,
  slotStart: null,
  slotEnd: null,
  slotProfessionalId: null
} as const

const isCreationPanel = (value: string | null): value is TAgendaCreationPanel =>
  CREATION_PANELS.includes(value as TAgendaCreationPanel)

const toSlotParam = (value: Date): string =>
  DateTime.fromJSDate(value).toFormat(SLOT_DATE_TIME_FORMAT)

const fromSlotParam = (value: string | null): Date | null => {
  if (!value) return null

  const parsed = DateTime.fromISO(value)
  return parsed.isValid ? parsed.toJSDate() : null
}

const isAgendaView = (value: string | null): value is AgendaViewEnum =>
  Object.values(AgendaViewEnum).includes(value as AgendaViewEnum)

const isAppointmentStatus = (
  value: string
): value is AppointmentStatusEnum =>
  Object.values(AppointmentStatusEnum).includes(value as AppointmentStatusEnum)

const parseCsv = (value: string | null): string[] =>
  value
    ? value
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
    : []

const toCsv = (values: string[]): string | null =>
  values.length > 0 ? [...values].sort().join(',') : null

/** Panel "active" agenda: everything except freed slots. */
export const ACTIVE_AGENDA_STATUSES: AppointmentStatusEnum[] =
  Object.values(AppointmentStatusEnum).filter(
    status => !RELEASED_SLOT_STATUSES.includes(status)
  )

/**
 * Day, view, filters and the appointment/block being composed live in the URL so a
 * receptionist can share or reload the exact screen she is looking at.
 *
 * Professional and status filters travel to the API as arrays. Service ids stay in the
 * URL as a booking focus: they narrow columns to who performs those services and dim
 * other appointments on the grid, without hiding occupancy from the list query. Empty
 * means "no restriction" for professionals/services, and the default active set for
 * statuses. A slot is stored as wall-clock text, not an instant: these synthetic Dates
 * only tell the calendar where to paint in the business day and must never be sent
 * directly to the API.
 */
export const useAgendaFilters = (timeZone: string) => {
  const [searchParams, setSearchParams] = useSearchParams()

  const viewParam = searchParams.get('view')
  const view = isAgendaView(viewParam) ? viewParam : AgendaViewEnum.DAY

  const dateParam = searchParams.get('date')
  const date = useMemo(() => {
    const parsed = dateParam ? DateTime.fromISO(dateParam) : null

    return parsed?.isValid
      ? parsed.startOf('day').toJSDate()
      : toBusinessWallClock(new Date(), timeZone)
  }, [dateParam, timeZone])

  // Legacy single-id params still open shared links from before multi-select.
  const professionalIds = useMemo(() => {
    const fromCsv = parseCsv(searchParams.get('professionalIds'))
    if (fromCsv.length > 0) return fromCsv
    const legacy = searchParams.get('professionalId')
    return legacy ? [legacy] : []
  }, [searchParams])

  const serviceIds = useMemo(() => {
    const fromCsv = parseCsv(searchParams.get('serviceIds'))
    if (fromCsv.length > 0) return fromCsv
    const legacy = searchParams.get('serviceId')
    return legacy ? [legacy] : []
  }, [searchParams])

  const statuses = useMemo(() => {
    const raw = parseCsv(searchParams.get('statuses')).filter(isAppointmentStatus)
    return raw
  }, [searchParams])

  const appointmentId = searchParams.get('appointmentId')
  const panelParam = searchParams.get('panel')
  const panel = isCreationPanel(panelParam) ? panelParam : null

  const slotStartParam = searchParams.get('slotStart')
  const slotEndParam = searchParams.get('slotEnd')
  const slotProfessionalId = searchParams.get('slotProfessionalId') ?? undefined
  const slot = useMemo<IAgendaSlotSelection | null>(() => {
    const start = fromSlotParam(slotStartParam)
    const end = fromSlotParam(slotEndParam)

    if (!start || !end || end <= start) return null

    return { start, end, professionalId: slotProfessionalId }
  }, [slotStartParam, slotEndParam, slotProfessionalId])

  const patchParams = useCallback(
    (patch: Record<string, string | null>) => {
      setSearchParams(
        current => {
          const next = new URLSearchParams(current)

          Object.entries(patch).forEach(([key, value]) => {
            if (value === null) next.delete(key)
            else next.set(key, value)
          })

          // Drop legacy single-id keys once arrays are written.
          if ('professionalIds' in patch) next.delete('professionalId')
          if ('serviceIds' in patch) next.delete('serviceId')
          if ('statuses' in patch) next.delete('status')

          return next
        },
        { replace: true }
      )
    },
    [setSearchParams]
  )

  const setDate = useCallback(
    (next: Date) =>
      patchParams({ date: toIsoDay(next), ...CLEAR_CREATION_PARAMS }),
    [patchParams]
  )

  const setView = useCallback(
    (next: AgendaViewEnum) =>
      patchParams({ view: next, ...CLEAR_CREATION_PARAMS }),
    [patchParams]
  )

  const openDay = useCallback(
    (next: Date) =>
      patchParams({
        date: toIsoDay(next),
        view: AgendaViewEnum.DAY,
        ...CLEAR_CREATION_PARAMS
      }),
    [patchParams]
  )

  const setProfessionalIds = useCallback(
    (next: string[]) => patchParams({ professionalIds: toCsv(next) }),
    [patchParams]
  )

  /** Preview "solo su agenda" replaces the whole professional selection. */
  const setProfessionalId = useCallback(
    (next: string) => patchParams({ professionalIds: next }),
    [patchParams]
  )

  const setServiceIds = useCallback(
    (next: string[]) => patchParams({ serviceIds: toCsv(next) }),
    [patchParams]
  )

  const setStatuses = useCallback(
    (next: AppointmentStatusEnum[]) => patchParams({ statuses: toCsv(next) }),
    [patchParams]
  )

  const setFilters = useCallback(
    (next: IAgendaFilterValues) =>
      patchParams({
        professionalIds: toCsv(next.professionalIds),
        serviceIds: toCsv(next.serviceIds),
        statuses: toCsv(next.statuses)
      }),
    [patchParams]
  )

  const setAppointmentId = useCallback(
    (next: string | null) =>
      patchParams({
        appointmentId: next,
        ...(next ? CLEAR_CREATION_PARAMS : {})
      }),
    [patchParams]
  )

  const openSlotChoice = useCallback(
    (next: IAgendaSlotSelection) =>
      patchParams({
        panel: AgendaPanelEnum.SLOT_CHOICE,
        slotStart: toSlotParam(next.start),
        slotEnd: toSlotParam(next.end),
        slotProfessionalId: next.professionalId ?? null,
        appointmentId: null
      }),
    [patchParams]
  )

  const openBooking = useCallback(
    (origin?: IAgendaSlotSelection) =>
      patchParams({
        panel: AgendaPanelEnum.BOOKING,
        slotStart: origin ? toSlotParam(origin.start) : null,
        slotEnd: origin ? toSlotParam(origin.end) : null,
        slotProfessionalId: origin?.professionalId ?? null,
        appointmentId: null
      }),
    [patchParams]
  )

  const openBlocking = useCallback(
    (origin: IAgendaSlotSelection) =>
      patchParams({
        panel: AgendaPanelEnum.BLOCKING,
        slotStart: toSlotParam(origin.start),
        slotEnd: toSlotParam(origin.end),
        slotProfessionalId: origin.professionalId ?? null,
        appointmentId: null
      }),
    [patchParams]
  )

  const closeCreationPanel = useCallback(
    () => patchParams(CLEAR_CREATION_PARAMS),
    [patchParams]
  )

  const range = useMemo(() => {
    const current = DateTime.fromJSDate(date)

    const unit = view === AgendaViewEnum.MONTH ? 'month' : 'week'
    const start =
      view === AgendaViewEnum.DAY
        ? current
        : current.startOf(unit).startOf('week')
    const end =
      view === AgendaViewEnum.DAY ? current : current.endOf(unit).endOf('week')

    return { from: toIsoDay(start.toJSDate()), to: toIsoDay(end.toJSDate()) }
  }, [date, view])

  const instantRange = useMemo(
    () => ({
      from: DateTime.fromISO(range.from, { zone: timeZone })
        .startOf('day')
        .toUTC()
        .toISO() as string,
      to: DateTime.fromISO(range.to, { zone: timeZone })
        .endOf('day')
        .toUTC()
        .toISO() as string
    }),
    [range, timeZone]
  )

  const apiStatuses =
    statuses.length > 0 ? statuses : ACTIVE_AGENDA_STATUSES

  return {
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
  }
}
