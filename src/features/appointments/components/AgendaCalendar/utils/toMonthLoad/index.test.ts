import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum, type IAppointment } from '../../../../types'
import { toMonthLoad } from '.'

const TIME_ZONE = 'America/La_Paz'

const appointment = (
  startsAt: string,
  status: AppointmentStatusEnum
): IAppointment =>
  ({
    id: startsAt + status,
    startsAt,
    endsAt: startsAt,
    status
  }) as IAppointment

describe('toMonthLoad', () => {
  it('counts the appointments of each day', () => {
    const load = toMonthLoad({
      appointments: [
        appointment('2026-08-17T14:00:00.000Z', AppointmentStatusEnum.CONFIRMED),
        appointment('2026-08-17T16:00:00.000Z', AppointmentStatusEnum.CONFIRMED),
        appointment('2026-08-18T14:00:00.000Z', AppointmentStatusEnum.CONFIRMED)
      ],
      timeZone: TIME_ZONE
    })

    expect(load.get('2026-08-17')?.total).toBe(2)
    expect(load.get('2026-08-18')?.total).toBe(1)
  })

  it('breaks the day down by status, in the order of the legend', () => {
    const load = toMonthLoad({
      appointments: [
        appointment('2026-08-17T14:00:00.000Z', AppointmentStatusEnum.ATTENDED),
        appointment(
          '2026-08-17T15:00:00.000Z',
          AppointmentStatusEnum.PENDING_DEPOSIT
        ),
        appointment('2026-08-17T16:00:00.000Z', AppointmentStatusEnum.CONFIRMED),
        appointment('2026-08-17T17:00:00.000Z', AppointmentStatusEnum.CONFIRMED)
      ],
      timeZone: TIME_ZONE
    })

    expect(load.get('2026-08-17')).toEqual({
      total: 4,
      segments: [
        { status: AppointmentStatusEnum.PENDING_DEPOSIT, count: 1 },
        { status: AppointmentStatusEnum.CONFIRMED, count: 2 },
        { status: AppointmentStatusEnum.ATTENDED, count: 1 }
      ]
    })
  })

  it('files each appointment under the day it happens at the salon, not in UTC', () => {
    // 01:30 UTC on the 18th is still the evening of the 17th in Bolivia.
    const load = toMonthLoad({
      appointments: [
        appointment('2026-08-18T01:30:00.000Z', AppointmentStatusEnum.CONFIRMED)
      ],
      timeZone: TIME_ZONE
    })

    expect(load.get('2026-08-17')?.total).toBe(1)
    expect(load.has('2026-08-18')).toBe(false)
  })

  it('leaves days without appointments out of the map', () => {
    expect(toMonthLoad({ appointments: [], timeZone: TIME_ZONE }).size).toBe(0)
  })
})
