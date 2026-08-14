import { DateTime } from 'luxon'

import { capitalize } from '@/utils/capitalize'

import type { IAgendaEntry } from '../../types'
import type { IAgendaEntryTiming } from './types'

const MS_PER_MINUTE = 60_000

const minutesBetweenIso = (from: string, to: string): number =>
  Math.round((Date.parse(to) - Date.parse(from)) / MS_PER_MINUTE)

/**
 * What the entry says about time, taken from the domain instead of from the grid: the
 * month view gives every event the same nominal length so the cells stay in
 * chronological order, so its end on screen is not the hour that was booked.
 *
 * Appointment length is the stored interval (`endsAt − startsAt`), which may differ from
 * the service catalog when staff shortened or stretched the slot in the panel.
 */
export const toEntryTiming = (event: IAgendaEntry): IAgendaEntryTiming => {
  const start = DateTime.fromJSDate(event.start).setLocale('es')

  const durationMinutes = event.appointment
    ? minutesBetweenIso(
        event.appointment.startsAt,
        event.appointment.endsAt
      )
    : event.block
      ? minutesBetweenIso(event.block.startsAt, event.block.endsAt)
      : Math.round((event.end.getTime() - event.start.getTime()) / MS_PER_MINUTE)

  return {
    startLabel: start.toFormat('HH:mm'),
    endLabel: start.plus({ minutes: durationMinutes }).toFormat('HH:mm'),
    durationMinutes,
    dayLabel: capitalize(start.toFormat("cccc d 'de' LLLL"))
  }
}
