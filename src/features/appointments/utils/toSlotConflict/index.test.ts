import { describe, expect, it } from 'vitest'

import {
  AppointmentStatusEnum,
  SlotConflictEnum,
  type IAppointment,
  type IScheduleBlock
} from '../../types'
import { toSlotConflict } from './index'

const TIME_ZONE = 'America/La_Paz'

const anAppointment = ({
  startsAt,
  endsAt,
  status = AppointmentStatusEnum.CONFIRMED,
  professionalId = 'camila'
}: {
  startsAt: string
  endsAt: string
  status?: AppointmentStatusEnum
  professionalId?: string
}): IAppointment => ({
  id: `${professionalId}-${startsAt}`,
  startsAt,
  endsAt,
  status,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'client', name: 'Ana', phoneE164: '+59170000000' },
  professional: { id: professionalId, name: 'Camila' },
  service: {
    id: 'service',
    name: 'Radiofrecuencia',
    durationMinutes: 45,
    price: { amount: '150.00', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: true
  }
})

const aBlock = ({
  startsAt,
  endsAt,
  professionalId = 'camila',
  isActive = true
}: {
  startsAt: string
  endsAt: string
  /** Null closes the whole business. */
  professionalId?: string | null
  isActive?: boolean
}): IScheduleBlock => ({
  id: `${professionalId ?? 'business'}-${startsAt}`,
  startsAt,
  endsAt,
  reason: null,
  isActive,
  professional: professionalId
    ? { id: professionalId, name: 'Camila' }
    : null
})

// 10:00–10:45 in La Paz, the appointment every case below is picked against.
const BOOKED = {
  startsAt: '2026-08-27T14:00:00.000Z',
  endsAt: '2026-08-27T14:45:00.000Z'
}

/** The grid hands stretches back as wall clock in the business timezone. */
const stretch = (fromHour: number, fromMinute: number, minutes: number) => {
  const start = new Date(2026, 7, 27, fromHour, fromMinute)

  return {
    start,
    end: new Date(start.getTime() + minutes * 60_000)
  }
}

const conflictFor = ({
  appointments = [],
  blocks = [],
  professionalId = 'camila',
  ...picked
}: {
  start: Date
  end: Date
  appointments?: IAppointment[]
  blocks?: IScheduleBlock[]
  /** Null stands for a view without columns, where nobody was picked. */
  professionalId?: string | null
}) =>
  toSlotConflict({
    appointments,
    blocks,
    professionalId: professionalId ?? undefined,
    timeZone: TIME_ZONE,
    ...picked
  })

describe('toSlotConflict', () => {
  it('reports the appointment already holding the picked stretch', () => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        appointments: [anAppointment(BOOKED)]
      })
    ).toBe(SlotConflictEnum.APPOINTMENT)
  })

  it('reports an appointment the stretch only overlaps in part', () => {
    expect(
      conflictFor({
        ...stretch(10, 30, 30),
        appointments: [anAppointment(BOOKED)]
      })
    ).toBe(SlotConflictEnum.APPOINTMENT)
  })

  it('leaves the hour an appointment ends on free', () => {
    expect(
      conflictFor({
        ...stretch(10, 45, 30),
        appointments: [anAppointment(BOOKED)]
      })
    ).toBeNull()
  })

  it('ignores what another professional has booked at the same hour', () => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        appointments: [anAppointment({ ...BOOKED, professionalId: 'daniela' })]
      })
    ).toBeNull()
  })

  it.each([
    AppointmentStatusEnum.ATTENDED,
    AppointmentStatusEnum.NO_SHOW,
    AppointmentStatusEnum.CANCELLED,
    AppointmentStatusEnum.RELEASED
  ])('gives the hour back once the appointment is %s', status => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        appointments: [anAppointment({ ...BOOKED, status })]
      })
    ).toBeNull()
  })

  it('reports a block over the professional', () => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        blocks: [aBlock(BOOKED)]
      })
    ).toBe(SlotConflictEnum.BLOCK)
  })

  it('ignores a block that was already lifted', () => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        blocks: [aBlock({ ...BOOKED, isActive: false })]
      })
    ).toBeNull()
  })

  it('names the appointment when a block covers it too, because that is what is in the way', () => {
    expect(
      conflictFor({
        ...stretch(10, 0, 30),
        appointments: [anAppointment(BOOKED)],
        blocks: [aBlock(BOOKED)]
      })
    ).toBe(SlotConflictEnum.APPOINTMENT)
  })

  describe('outside the day view, where a column is the whole team', () => {
    it('cannot tell whose hour is taken, so it says nothing', () => {
      expect(
        conflictFor({
          ...stretch(10, 0, 30),
          appointments: [anAppointment(BOOKED)],
          blocks: [aBlock(BOOKED)],
          professionalId: null
        })
      ).toBeNull()
    })

    it('still reports a block that closes the whole business', () => {
      expect(
        conflictFor({
          ...stretch(10, 0, 30),
          blocks: [aBlock({ ...BOOKED, professionalId: null })],
          professionalId: null
        })
      ).toBe(SlotConflictEnum.BLOCK)
    })
  })

  it('reads the appointment in the timezone of the business, not of the browser', () => {
    const appointments = [anAppointment(BOOKED)]

    expect(conflictFor({ ...stretch(10, 0, 30), appointments })).toBe(
      SlotConflictEnum.APPOINTMENT
    )
    expect(
      toSlotConflict({
        ...stretch(10, 0, 30),
        appointments,
        blocks: [],
        professionalId: 'camila',
        // 14:00Z is 14:00 in UTC and 10:00 in La Paz: the same hour is free here.
        timeZone: 'UTC'
      })
    ).toBeNull()
  })
})
