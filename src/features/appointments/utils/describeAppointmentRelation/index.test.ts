import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum, type IAppointment } from '../../types'
import { describeAppointmentRelation } from './index'

const TIME_ZONE = 'America/La_Paz'

const appointment = (
  startsAt: string,
  status: AppointmentStatusEnum,
  serviceName = 'Limpieza facial'
): IAppointment => ({
  id: `${startsAt}-${serviceName}`,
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
    id: serviceName,
    name: serviceName,
    durationMinutes: 60,
    price: { amount: '150', symbol: 'Bs', currency: 'BOB' },
    requiresDeposit: false
  }
})

describe('describeAppointmentRelation', () => {
  it('dates the relation from the first appointment, whatever happened to it', () => {
    const relation = describeAppointmentRelation(
      [
        appointment('2026-06-10T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment('2026-03-02T14:00:00.000Z', AppointmentStatusEnum.CANCELLED)
      ],
      TIME_ZONE
    )

    expect(relation.firstAt?.toISODate()).toBe('2026-03-02')
  })

  it('counts only a visit that happened as the last visit', () => {
    const relation = describeAppointmentRelation(
      [
        appointment('2026-06-10T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment('2026-07-20T14:00:00.000Z', AppointmentStatusEnum.NO_SHOW)
      ],
      TIME_ZONE
    )

    expect(relation.lastAttendedAt?.toISODate()).toBe('2026-06-10')
  })

  it('names the usual service once it was attended more than once', () => {
    const relation = describeAppointmentRelation(
      [
        appointment('2026-05-01T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment('2026-06-01T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment(
          '2026-07-01T14:00:00.000Z',
          AppointmentStatusEnum.ATTENDED,
          'Peeling químico'
        )
      ],
      TIME_ZONE
    )

    expect(relation.favoriteService).toBe('Limpieza facial')
  })

  it('names no usual service when nothing repeats', () => {
    const relation = describeAppointmentRelation(
      [
        appointment('2026-05-01T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment(
          '2026-06-01T14:00:00.000Z',
          AppointmentStatusEnum.ATTENDED,
          'Peeling químico'
        )
      ],
      TIME_ZONE
    )

    expect(relation.favoriteService).toBeNull()
  })

  it('says nothing about somebody who never booked', () => {
    const relation = describeAppointmentRelation([], TIME_ZONE)

    expect(relation.firstAt).toBeNull()
    expect(relation.lastAttendedAt).toBeNull()
    expect(relation.favoriteService).toBeNull()
  })
})
