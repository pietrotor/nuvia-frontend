import { describe, expect, it } from 'vitest'

import type { IAgendaMove } from '../../components/AgendaCalendar/types'
import { AppointmentStatusEnum, type IAppointment } from '../../types'
import { toAppointmentMoveSummary } from './index'

const TIME_ZONE = 'America/La_Paz'

/** 10:00 to 10:45 of Friday the 21st in La Paz, which runs four hours behind UTC. */
const APPOINTMENT: IAppointment = {
  id: 'appointment',
  startsAt: '2026-08-21T14:00:00.000Z',
  endsAt: '2026-08-21T14:45:00.000Z',
  status: AppointmentStatusEnum.CONFIRMED,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'client', name: 'Ana Torrico', phoneE164: '+59170000000' },
  professional: { id: 'daniela', name: 'Daniela' },
  service: {
    id: 'service',
    name: 'Corte y peinado',
    durationMinutes: 45,
    price: { amount: '150.00', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: false
  }
}

/** Wall clock in the business timezone, the way the grid hands a drop back. */
const wallClock = (day: number, hour: number, minute = 0) =>
  new Date(2026, 7, day, hour, minute)

const aMove = (start: Date, end: Date): IAgendaMove => ({
  appointment: APPOINTMENT,
  start,
  end,
  professionalId: APPOINTMENT.professional.id
})

describe('toAppointmentMoveSummary', () => {
  it('names both ends of a drag to another hour of the same day', () => {
    const summary = toAppointmentMoveSummary({
      move: aMove(wallClock(21, 12, 30), wallClock(21, 13, 15)),
      timeZone: TIME_ZONE
    })

    expect(summary).toMatchObject({
      clientName: 'Ana Torrico',
      serviceName: 'Corte y peinado',
      time: { before: '10:00', after: '12:30' },
      endTime: { before: '10:45', after: '13:15' },
      isSameDay: true,
      duration: null,
      handover: null,
      isDurationOnly: false
    })
    expect(summary?.day.after).toBe('Viernes 21 de agosto')
  })

  it('reads the day of both ends when the appointment changes day', () => {
    const summary = toAppointmentMoveSummary({
      move: aMove(wallClock(24, 9), wallClock(24, 9, 45)),
      timeZone: TIME_ZONE
    })

    expect(summary?.isSameDay).toBe(false)
    expect(summary?.day).toEqual({
      before: 'Viernes 21 de agosto',
      after: 'Lunes 24 de agosto'
    })
    // What fits under an hour on a phone, which is where the panel is used.
    expect(summary?.compactDay).toEqual({
      before: 'Vie 21 ago',
      after: 'Lun 24 ago'
    })
  })

  it('marks a stretched card as a change of duration and nothing else', () => {
    const summary = toAppointmentMoveSummary({
      move: aMove(wallClock(21, 10), wallClock(21, 11)),
      timeZone: TIME_ZONE
    })

    expect(summary).toMatchObject({
      isDurationOnly: true,
      duration: { before: 45, after: 60 },
      endTime: { before: '10:45', after: '11:00' }
    })
  })

  it('reports the span that will be saved, snapped to the grid', () => {
    const summary = toAppointmentMoveSummary({
      move: aMove(wallClock(21, 10), wallClock(21, 11, 5)),
      timeZone: TIME_ZONE
    })

    expect(summary?.duration).toEqual({ before: 45, after: 60 })
    expect(summary?.endTime.after).toBe('11:00')
  })

  it('asks nothing when the stretch snaps back to the span it already had', () => {
    expect(
      toAppointmentMoveSummary({
        move: aMove(wallClock(21, 10), wallClock(21, 10, 50)),
        timeZone: TIME_ZONE
      })
    ).toBeNull()
  })

  it('reports who takes the appointment when it changes hands', () => {
    const summary = toAppointmentMoveSummary({
      move: aMove(wallClock(21, 12), wallClock(21, 12, 45)),
      timeZone: TIME_ZONE,
      professional: { id: 'jimena', name: 'Jimena' }
    })

    expect(summary?.handover).toEqual({ before: 'Daniela', after: 'Jimena' })
    expect(summary?.isDurationOnly).toBe(false)
  })

  it('asks nothing when the card was put back where it was', () => {
    expect(
      toAppointmentMoveSummary({
        move: aMove(wallClock(21, 10), wallClock(21, 10, 45)),
        timeZone: TIME_ZONE
      })
    ).toBeNull()
  })
})
