import { DateTime } from 'luxon'
import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum, type IAppointment } from '../../types'
import { splitAppointmentHistory } from './index'

const TIME_ZONE = 'America/La_Paz'
const NOW = DateTime.fromISO('2026-08-12T17:00:00.000Z')

const appointment = (
  startsAt: string,
  status = AppointmentStatusEnum.ATTENDED
): IAppointment => ({
  id: startsAt,
  startsAt,
  endsAt: startsAt,
  status,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'client', name: 'Andrea Guzmán', phoneE164: '+59170000013' },
  professional: { id: 'pro', name: 'Camila Rojas' },
  service: {
    id: 'service',
    name: 'Limpieza facial',
    durationMinutes: 60,
    price: { amount: '150', symbol: 'Bs', currency: 'BOB' },
    requiresDeposit: false
  }
})

describe('splitAppointmentHistory', () => {
  it('puts what is still coming first, closest one leading', () => {
    const { upcoming } = splitAppointmentHistory(
      [
        appointment('2026-08-20T14:00:00.000Z'),
        appointment('2026-08-14T14:00:00.000Z'),
        appointment('2026-08-01T14:00:00.000Z')
      ],
      TIME_ZONE,
      NOW
    )

    expect(upcoming.map(item => item.startsAt)).toEqual([
      '2026-08-14T14:00:00.000Z',
      '2026-08-20T14:00:00.000Z'
    ])
  })

  it('groups the past by month, newest month and appointment first', () => {
    const { past } = splitAppointmentHistory(
      [
        appointment('2026-07-02T14:00:00.000Z'),
        appointment('2026-08-05T14:00:00.000Z'),
        appointment('2026-08-01T14:00:00.000Z')
      ],
      TIME_ZONE,
      NOW
    )

    expect(past.map(group => group.label)).toEqual(['Agosto 2026', 'Julio 2026'])
    expect(past[0].appointments.map(item => item.startsAt)).toEqual([
      '2026-08-05T14:00:00.000Z',
      '2026-08-01T14:00:00.000Z'
    ])
  })

  it('reads an hour that already passed as history whatever its status says', () => {
    const { upcoming, past } = splitAppointmentHistory(
      [
        appointment('2026-08-12T13:00:00.000Z', AppointmentStatusEnum.CONFIRMED)
      ],
      TIME_ZONE,
      NOW
    )

    expect(upcoming).toHaveLength(0)
    expect(past[0].appointments).toHaveLength(1)
  })

  it('groups by the day the business is living, not by UTC', () => {
    // 01:30 UTC on the 1st is still 21:30 of the previous month in Bolivia (UTC-4).
    const { past } = splitAppointmentHistory(
      [appointment('2026-08-01T01:30:00.000Z')],
      TIME_ZONE,
      NOW
    )

    expect(past[0].label).toBe('Julio 2026')
  })
})
