import { DateTime } from 'luxon'

import { capitalize } from '@/utils/capitalize'

import type { IAgendaMove } from '../../components/AgendaCalendar/types'
import { AGENDA_COPY } from '../../constants'
import type { IAppointmentProfessional } from '../../types'
import {
  droppedDurationMinutes,
  minutesBetweenDates,
  minutesBetweenIso
} from '../appointmentDuration'

interface IChange<TValue> {
  before: TValue
  after: TValue
}

export interface IAppointmentMoveSummary {
  clientName: string
  serviceName: string
  day: IChange<string>
  /** The same day in as few words as fit under an hour on a phone. */
  compactDay: IChange<string>
  time: IChange<string>
  /** Both ends land on the same day, so the day is worth saying once instead of twice. */
  isSameDay: boolean
  /** The hour each end finishes at, for the person who has to fit the next client in. */
  endTime: IChange<string>
  /** Null while the span holds, which is every plain drag across the grid. */
  duration: IChange<number> | null
  /** Null while the same person keeps the appointment. */
  handover: IChange<string> | null
  /** The edge of the card was dragged: the day and the hour held, the span did not. */
  isDurationOnly: boolean
}

interface IToAppointmentMoveSummaryInput {
  move: IAgendaMove
  timeZone: string
  /** Whoever is taking the appointment, resolved by the caller from the team list. */
  professional?: IAppointmentProfessional
}

const DAY_FORMAT = "cccc d 'de' LLLL"
const COMPACT_DAY_FORMAT = 'ccc d LLL'
const TIME_FORMAT = 'HH:mm'

/**
 * What a drop on the grid actually changed, before anything is saved. Returns null when it
 * changed nothing — a card picked up and put back where it was is how somebody undoes a
 * drag, and answering that with a confirmation teaches people to dismiss confirmations.
 */
export const toAppointmentMoveSummary = ({
  move,
  timeZone,
  professional
}: IToAppointmentMoveSummaryInput): IAppointmentMoveSummary | null => {
  const { appointment } = move

  const before = DateTime.fromISO(appointment.startsAt, {
    zone: timeZone
  }).setLocale('es')
  const beforeEnd = DateTime.fromISO(appointment.endsAt, { zone: timeZone })
  const after = DateTime.fromJSDate(move.start).setLocale('es')

  const day = {
    before: capitalize(before.toFormat(DAY_FORMAT)),
    after: capitalize(after.toFormat(DAY_FORMAT))
  }
  const compactDay = {
    before: capitalize(before.toFormat(COMPACT_DAY_FORMAT)),
    after: capitalize(after.toFormat(COMPACT_DAY_FORMAT))
  }
  const time = {
    before: before.toFormat(TIME_FORMAT),
    after: after.toFormat(TIME_FORMAT)
  }

  const durationBefore = minutesBetweenIso(
    appointment.startsAt,
    appointment.endsAt
  )
  // Not the span of the drag: the one that will be saved, so both agree on the minute.
  const durationAfter = droppedDurationMinutes({
    draggedMinutes: minutesBetweenDates(move.start, move.end),
    currentMinutes: durationBefore
  })

  const handover = professional
    ? { before: appointment.professional.name, after: professional.name }
    : null
  const duration =
    durationBefore === durationAfter
      ? null
      : { before: durationBefore, after: durationAfter }

  const isSameDay = before.toISODate() === after.toISODate()
  const isSameStart = isSameDay && time.before === time.after

  if (isSameStart && !duration && !handover) return null

  return {
    clientName: appointment.client.name ?? AGENDA_COPY.unnamedClient,
    serviceName: appointment.service.name,
    day,
    compactDay,
    time,
    isSameDay,
    endTime: {
      before: beforeEnd.toFormat(TIME_FORMAT),
      // Not where the drag ended: the hour that will be saved, once snapped to the grid.
      after: after.plus({ minutes: durationAfter }).toFormat(TIME_FORMAT)
    },
    duration,
    handover,
    isDurationOnly: isSameStart && !handover
  }
}
