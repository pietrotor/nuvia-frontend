import { describe, expect, it } from 'vitest'

import type { IBranchProfessional } from '@/features/branches'
import type { IService } from '@/features/services'

import { AppointmentStatusEnum, type IAppointment } from '../../../../types'
import {
  PROFESSIONAL_PREVIEW_COPY,
  PROFESSIONAL_PREVIEW_SERVICE_LIMIT
} from '../../constants'
import {
  ProfessionalDutyStatusEnum,
  toProfessionalPreview
} from '.'

const TIME_ZONE = 'America/La_Paz'

const emptyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
} as const

const professional = (
  weeklyHours: IBranchProfessional['weeklyHours'] = {
    ...emptyHours,
    mon: { start: '09:00', end: '18:00' }
  }
): IBranchProfessional => ({
  id: 'pro-1',
  name: 'Ana',
  specialty: null,
  bio: null,
  isActive: true,
  avatarUrl: null,
  weeklyHours
})

const service = (
  id: string,
  name: string,
  professionalIds: string[] = ['pro-1']
): IService => ({
  id,
  name,
  description: null,
  includes: null,
  excludes: null,
  preparation: null,
  keywords: [],
  durationMinutes: 60,
  price: { amount: '100.00', currency: 'BOB', symbol: 'Bs' },
  requiresDeposit: false,
  depositAmount: null,
  depositPercent: null,
  depositQrId: null,
  professionalIds,
  bookingQuestions: [],
  clientChoosesProfessional: false,
  isActive: true
})

const appointment = (
  overrides: Partial<IAppointment> &
    Pick<IAppointment, 'id' | 'startsAt' | 'endsAt' | 'status'>
): IAppointment => ({
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'c1', name: 'Cliente', phoneE164: '+59170000000' },
  professional: { id: 'pro-1', name: 'Ana' },
  service: {
    id: 'svc-1',
    name: 'Corte',
    durationMinutes: 60,
    price: { amount: '100.00', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: false
  },
  ...overrides
})

// Monday 2026-08-10 in La Paz wall clock.
const monday = new Date(2026, 7, 10, 12, 0, 0, 0)

describe('toProfessionalPreview', () => {
  it('marks a closed day without inventing hours', () => {
    const preview = toProfessionalPreview({
      professional: professional(emptyHours),
      services: [],
      appointments: [],
      date: monday,
      now: monday,
      timeZone: TIME_ZONE
    })

    expect(preview.dutyStatus).toBe(ProfessionalDutyStatusEnum.OFF)
    expect(preview.dutyLabel).toBe(PROFESSIONAL_PREVIEW_COPY.closedDay)
    expect(preview.hoursLabel).toBeNull()
    expect(preview.appointmentsSummary).toBe(
      PROFESSIONAL_PREVIEW_COPY.noAppointments
    )
  })

  it('says on duty while the visible day is today and the clock is inside the shift', () => {
    const preview = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments: [],
      date: monday,
      now: new Date(2026, 7, 10, 12, 30, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(preview.dutyStatus).toBe(ProfessionalDutyStatusEnum.ON_DUTY)
    expect(preview.dutyLabel).toBe(PROFESSIONAL_PREVIEW_COPY.onDuty)
    expect(preview.hoursLabel).toBe(
      PROFESSIONAL_PREVIEW_COPY.hoursRange('09:00', '18:00')
    )
  })

  it('announces the start time before the shift begins', () => {
    const preview = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments: [],
      date: monday,
      now: new Date(2026, 7, 10, 8, 0, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(preview.dutyStatus).toBe(ProfessionalDutyStatusEnum.BEFORE)
    expect(preview.dutyLabel).toBe(
      PROFESSIONAL_PREVIEW_COPY.startsAt('09:00')
    )
  })

  it('marks the shift as finished after closing time', () => {
    const preview = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments: [],
      date: monday,
      now: new Date(2026, 7, 10, 19, 0, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(preview.dutyStatus).toBe(ProfessionalDutyStatusEnum.AFTER)
    expect(preview.dutyLabel).toBe(PROFESSIONAL_PREVIEW_COPY.finished)
  })

  it('keeps hours for a future day without claiming the person is on duty', () => {
    const preview = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments: [],
      date: new Date(2026, 7, 17, 12, 0, 0, 0),
      now: monday,
      timeZone: TIME_ZONE
    })

    expect(preview.dutyStatus).toBe(ProfessionalDutyStatusEnum.BEFORE)
    expect(preview.dutyLabel).toBe(
      PROFESSIONAL_PREVIEW_COPY.startsAt('09:00')
    )
    expect(preview.hoursLabel).toBe(
      PROFESSIONAL_PREVIEW_COPY.hoursRange('09:00', '18:00')
    )
  })

  it('caps services and reports how many remain', () => {
    const services = Array.from(
      { length: PROFESSIONAL_PREVIEW_SERVICE_LIMIT + 2 },
      (_, index) => service(`svc-${index}`, `Servicio ${index + 1}`)
    )

    const preview = toProfessionalPreview({
      professional: professional(),
      services: [
        ...services,
        { ...service('inactive', 'Inactivo'), isActive: false },
        service('other', 'Otro pro', ['pro-2'])
      ],
      appointments: [],
      date: monday,
      now: monday,
      timeZone: TIME_ZONE
    })

    expect(preview.services).toHaveLength(PROFESSIONAL_PREVIEW_SERVICE_LIMIT)
    expect(preview.moreServicesCount).toBe(2)
  })

  it('ignores cancelled and released appointments when counting the day', () => {
    const preview = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments: [
        appointment({
          id: 'a1',
          startsAt: '2026-08-10T15:00:00.000Z',
          endsAt: '2026-08-10T16:00:00.000Z',
          status: AppointmentStatusEnum.CONFIRMED
        }),
        appointment({
          id: 'a2',
          startsAt: '2026-08-10T17:00:00.000Z',
          endsAt: '2026-08-10T18:00:00.000Z',
          status: AppointmentStatusEnum.CANCELLED
        }),
        appointment({
          id: 'a3',
          startsAt: '2026-08-10T18:00:00.000Z',
          endsAt: '2026-08-10T19:00:00.000Z',
          status: AppointmentStatusEnum.RELEASED
        })
      ],
      date: monday,
      now: new Date(2026, 7, 10, 9, 0, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(preview.appointmentCount).toBe(1)
    expect(preview.nextAppointmentAt).toBe('11:00')
    expect(preview.appointmentsSummary).toContain('1 cita')
    expect(preview.appointmentsSummary).toContain('próxima a las 11:00')
  })

  it('picks the next upcoming appointment and hides it on past days', () => {
    const appointments = [
      appointment({
        id: 'past',
        startsAt: '2026-08-10T14:00:00.000Z',
        endsAt: '2026-08-10T15:00:00.000Z',
        status: AppointmentStatusEnum.ATTENDED
      }),
      appointment({
        id: 'next',
        startsAt: '2026-08-10T19:00:00.000Z',
        endsAt: '2026-08-10T20:00:00.000Z',
        status: AppointmentStatusEnum.CONFIRMED
      })
    ]

    const today = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments,
      date: monday,
      now: new Date(2026, 7, 10, 12, 0, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(today.nextAppointmentAt).toBe('15:00')

    const pastDay = toProfessionalPreview({
      professional: professional(),
      services: [],
      appointments,
      date: monday,
      now: new Date(2026, 7, 11, 12, 0, 0, 0),
      timeZone: TIME_ZONE
    })

    expect(pastDay.appointmentCount).toBe(2)
    expect(pastDay.nextAppointmentAt).toBeNull()
    expect(pastDay.appointmentsSummary).toBe(
      PROFESSIONAL_PREVIEW_COPY.appointmentsCount(2)
    )
  })
})
