import { describe, expect, it } from 'vitest'

import { AppointmentStatusEnum, type IAppointment } from '../../../../types'
import { AgendaEntryKindEnum, type IAgendaEntry } from '../../types'
import { toEntryTiming } from '.'

const appointment: IAppointment = {
  id: 'appointment-1',
  startsAt: '2026-08-12T18:00:00.000Z',
  endsAt: '2026-08-12T19:30:00.000Z',
  status: AppointmentStatusEnum.CONFIRMED,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'client-1', name: 'Camila Rojas', phoneE164: '+59170000000' },
  professional: { id: 'professional-1', name: 'Ana Pérez' },
  service: {
    id: 'service-1',
    name: 'Manicure semipermanente',
    durationMinutes: 90,
    price: { amount: '150', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: false
  }
}

const entry = (overrides: Partial<IAgendaEntry> = {}): IAgendaEntry => ({
  id: 'entry-1',
  title: 'Manicure semipermanente',
  start: new Date(2026, 7, 12, 14, 0),
  end: new Date(2026, 7, 12, 15, 30),
  kind: AgendaEntryKindEnum.APPOINTMENT,
  resourceId: 'professional-1',
  appointment,
  ...overrides
})

describe('toEntryTiming', () => {
  it('reads the range from the appointment interval', () => {
    const timing = toEntryTiming(entry())

    expect(timing.startLabel).toBe('14:00')
    expect(timing.endLabel).toBe('15:30')
    expect(timing.durationMinutes).toBe(90)
    expect(timing.dayLabel).toBe('Miércoles 12 de agosto')
  })

  it('ignores the nominal length the month grid gives the entry', () => {
    const timing = toEntryTiming(
      entry({ end: new Date(2026, 7, 12, 14, 30) })
    )

    expect(timing.endLabel).toBe('15:30')
  })

  it('prefers the stored endsAt over the service catalog', () => {
    const timing = toEntryTiming(
      entry({
        appointment: {
          ...appointment,
          endsAt: '2026-08-12T18:45:00.000Z',
          service: { ...appointment.service, durationMinutes: 90 }
        }
      })
    )

    expect(timing.durationMinutes).toBe(45)
    expect(timing.endLabel).toBe('14:45')
  })

  it('measures a block by the hours it closes', () => {
    const timing = toEntryTiming(
      entry({
        kind: AgendaEntryKindEnum.BLOCK,
        appointment: undefined,
        end: new Date(2026, 7, 12, 14, 30),
        block: {
          id: 'block-1',
          startsAt: '2026-08-12T18:00:00.000Z',
          endsAt: '2026-08-12T20:00:00.000Z',
          reason: 'Almuerzo',
          isActive: true,
          professional: null
        }
      })
    )

    expect(timing.durationMinutes).toBe(120)
    expect(timing.endLabel).toBe('16:00')
  })
})
