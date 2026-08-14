import type { IBranchProfessional, TWeekday } from '@/features/branches'
import type { IService } from '@/features/services'
import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import {
  PROFESSIONAL_PREVIEW_COPY,
  PROFESSIONAL_PREVIEW_SERVICE_LIMIT
} from '../../constants'
import type { IAppointment } from '../../../../types'
import { RELEASED_SLOT_STATUSES } from '../../../../constants'
import { toMinutesOfDay } from '../toMinutesOfDay'

// Indexed by `Date.getDay()`, which counts from Sunday.
const WEEKDAY_KEYS: TWeekday[] = [
  'sun',
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat'
]

export enum ProfessionalDutyStatusEnum {
  OFF = 'off',
  BEFORE = 'before',
  ON_DUTY = 'on_duty',
  AFTER = 'after'
}

export interface IProfessionalPreviewService {
  id: string
  name: string
}

export interface IProfessionalPreview {
  name: string
  avatarUrl: string | null
  dutyStatus: ProfessionalDutyStatusEnum
  dutyLabel: string
  hoursLabel: string | null
  services: IProfessionalPreviewService[]
  moreServicesCount: number
  appointmentCount: number
  appointmentsSummary: string
  nextAppointmentAt: string | null
}

interface IToProfessionalPreviewInput {
  professional: IBranchProfessional
  services: IService[]
  appointments: IAppointment[]
  /** Wall-clock day the agenda is showing. */
  date: Date
  /** Instant used as "now", already converted to business wall clock. */
  now: Date
  timeZone: string
}

const isSameWallDay = (left: Date, right: Date): boolean =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate()

const toWallClockFromInstant = (
  instant: string,
  timeZone: string
): Date => toBusinessWallClock(instant, timeZone)

/**
 * Builds the operational snapshot shown when the receptionist inspects a professional
 * column. Everything is derived from data already on the agenda: no extra request.
 */
export const toProfessionalPreview = ({
  professional,
  services,
  appointments,
  date,
  now,
  timeZone
}: IToProfessionalPreviewInput): IProfessionalPreview => {
  const shift = professional.weeklyHours[WEEKDAY_KEYS[date.getDay()]]

  let dutyStatus = ProfessionalDutyStatusEnum.OFF
  let dutyLabel = PROFESSIONAL_PREVIEW_COPY.closedDay
  let hoursLabel: string | null = null

  if (shift) {
    hoursLabel = PROFESSIONAL_PREVIEW_COPY.hoursRange(shift.start, shift.end)

    const isLookingAtToday = isSameWallDay(date, now)
    const startMinutes = toMinutesOfDay(shift.start)
    const endMinutes = toMinutesOfDay(shift.end)
    const nowMinutes = now.getHours() * 60 + now.getMinutes()

    if (!isLookingAtToday) {
      // Past and future days still carry a shift, but "on duty" only makes sense today.
      const isPastDay = date.getTime() < new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      ).getTime()

      dutyStatus = isPastDay
        ? ProfessionalDutyStatusEnum.AFTER
        : ProfessionalDutyStatusEnum.BEFORE
      dutyLabel = isPastDay
        ? PROFESSIONAL_PREVIEW_COPY.finished
        : PROFESSIONAL_PREVIEW_COPY.startsAt(shift.start)
    } else if (nowMinutes < startMinutes) {
      dutyStatus = ProfessionalDutyStatusEnum.BEFORE
      dutyLabel = PROFESSIONAL_PREVIEW_COPY.startsAt(shift.start)
    } else if (nowMinutes >= endMinutes) {
      dutyStatus = ProfessionalDutyStatusEnum.AFTER
      dutyLabel = PROFESSIONAL_PREVIEW_COPY.finished
    } else {
      dutyStatus = ProfessionalDutyStatusEnum.ON_DUTY
      dutyLabel = PROFESSIONAL_PREVIEW_COPY.onDuty
    }
  }

  const activeServices = services
    .filter(
      service =>
        service.isActive && service.professionalIds.includes(professional.id)
    )
    .map(service => ({ id: service.id, name: service.name }))

  const servicesShown = activeServices.slice(
    0,
    PROFESSIONAL_PREVIEW_SERVICE_LIMIT
  )
  const moreServicesCount = Math.max(
    activeServices.length - PROFESSIONAL_PREVIEW_SERVICE_LIMIT,
    0
  )

  const dayAppointments = appointments
    .filter(appointment => appointment.professional.id === professional.id)
    .filter(
      appointment => !RELEASED_SLOT_STATUSES.includes(appointment.status)
    )
    .map(appointment => ({
      appointment,
      wallStart: toWallClockFromInstant(appointment.startsAt, timeZone)
    }))
    .filter(({ wallStart }) => isSameWallDay(wallStart, date))
    .sort(
      (left, right) => left.wallStart.getTime() - right.wallStart.getTime()
    )

  const appointmentCount = dayAppointments.length
  const isFutureOrToday =
    date.getTime() >=
    new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()

  const next = isFutureOrToday
    ? dayAppointments.find(({ wallStart }) => wallStart.getTime() >= now.getTime())
    : undefined

  const nextAppointmentAt = next
    ? `${String(next.wallStart.getHours()).padStart(2, '0')}:${String(next.wallStart.getMinutes()).padStart(2, '0')}`
    : null

  const appointmentsSummary =
    appointmentCount === 0
      ? PROFESSIONAL_PREVIEW_COPY.noAppointments
      : nextAppointmentAt
        ? `${PROFESSIONAL_PREVIEW_COPY.appointmentsCount(appointmentCount)} · ${PROFESSIONAL_PREVIEW_COPY.nextAppointment(nextAppointmentAt)}`
        : PROFESSIONAL_PREVIEW_COPY.appointmentsCount(appointmentCount)

  return {
    name: professional.name,
    avatarUrl: professional.avatarUrl,
    dutyStatus,
    dutyLabel,
    hoursLabel,
    services: servicesShown,
    moreServicesCount,
    appointmentCount,
    appointmentsSummary,
    nextAppointmentAt
  }
}
