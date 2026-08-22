import { DateTime } from 'luxon'
import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum, type IAppointment } from '../../types'
import { countOccupiedOnDay } from './index'

const TIME_ZONE = 'America/La_Paz'

const anAppointment = (
  startsAt: string,
  status: AppointmentStatusEnum
): IAppointment => ({
  id: startsAt,
  startsAt,
  endsAt: startsAt,
  status,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'client', name: 'Ana', phoneE164: '+59170000000' },
  professional: { id: 'professional', name: 'Camila' },
  service: {
    id: 'service',
    name: 'Limpieza facial',
    durationMinutes: 60,
    price: { amount: '150.00', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: false
  }
})

describe('countOccupiedOnDay', () => {
  const day = DateTime.fromISO('2026-08-17T00:00:00', { zone: TIME_ZONE })

  it('counts only the appointments that occupy an hour of that day', () => {
    const appointments = [
      anAppointment('2026-08-17T13:00:00.000Z', AppointmentStatusEnum.CONFIRMED),
      anAppointment(
        '2026-08-17T15:00:00.000Z',
        AppointmentStatusEnum.PENDING_DEPOSIT
      ),
      anAppointment('2026-08-17T17:00:00.000Z', AppointmentStatusEnum.ATTENDED),
      anAppointment('2026-08-17T19:00:00.000Z', AppointmentStatusEnum.CANCELLED),
      anAppointment('2026-08-17T20:00:00.000Z', AppointmentStatusEnum.RELEASED),
      anAppointment('2026-08-17T21:00:00.000Z', AppointmentStatusEnum.NO_SHOW),
      anAppointment('2026-08-18T13:00:00.000Z', AppointmentStatusEnum.CONFIRMED)
    ]

    expect(countOccupiedOnDay(appointments, TIME_ZONE, day)).toBe(3)
  })

  it('reads the day in the timezone of the business, not of the browser', () => {
    // 02:00Z on the 18th is still 22:00 of the 17th in La Paz.
    const appointments = [
      anAppointment('2026-08-18T02:00:00.000Z', AppointmentStatusEnum.CONFIRMED)
    ]

    expect(countOccupiedOnDay(appointments, TIME_ZONE, day)).toBe(1)
    expect(countOccupiedOnDay(appointments, 'UTC', day)).toBe(0)
  })

  it('returns zero when there is nothing booked', () => {
    expect(countOccupiedOnDay([], TIME_ZONE, day)).toBe(0)
  })
})
