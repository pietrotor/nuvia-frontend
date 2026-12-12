import { describe, expect, it } from 'vitest'

import type { IService } from '@/features/services'

import { AppointmentStatusEnum, type IAppointment } from '../../../../types'
import { AgendaEntryKindEnum, type IAgendaEntry } from '../../types'
import { toMoveDecision } from '.'
import { MoveDecisionEnum } from './types'

const START = new Date(2026, 7, 17, 10, 0)
const END = new Date(2026, 7, 17, 11, 0)

const service: IService = {
  id: 'svc-1',
  name: 'Corte',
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
  professionalIds: ['pro-1', 'pro-2'],
  bookingQuestions: [],
  clientChoosesProfessional: false,
  isActive: true
}

const appointment: IAppointment = {
  id: 'apt-1',
  startsAt: '2026-08-17T13:00:00.000Z',
  endsAt: '2026-08-17T14:00:00.000Z',
  status: AppointmentStatusEnum.CONFIRMED,
  depositAmount: null,
  hasDepositReceipt: false,
  depositReceiptReceivedAt: null,
  depositVerifiedAt: null,
  client: { id: 'c1', name: 'Clienta', phoneE164: '+59170000000' },
  professional: { id: 'pro-1', name: 'Ana' },
  service: {
    id: 'svc-1',
    name: 'Corte',
    durationMinutes: 60,
    price: { amount: '100.00', currency: 'BOB', symbol: 'Bs' },
    requiresDeposit: false
  }
}

const entry: IAgendaEntry = {
  id: 'apt-1',
  title: 'Clienta',
  start: START,
  end: END,
  kind: AgendaEntryKindEnum.APPOINTMENT,
  resourceId: 'pro-1',
  appointment
}

describe('toMoveDecision', () => {
  it('moves the appointment to a column of somebody who performs the service', () => {
    expect(
      toMoveDecision({
        event: entry,
        start: START,
        end: END,
        resourceId: 'pro-2',
        services: [service]
      })
    ).toEqual({
      kind: MoveDecisionEnum.MOVE,
      move: { appointment, start: START, end: END, professionalId: 'pro-2' }
    })
  })

  it('blocks the drop when the column belongs to somebody who does not perform it', () => {
    expect(
      toMoveDecision({
        event: entry,
        start: START,
        end: END,
        resourceId: 'pro-9',
        services: [service]
      })
    ).toEqual({
      kind: MoveDecisionEnum.BLOCKED,
      blocked: { appointment, professionalId: 'pro-9' }
    })
  })

  it('keeps the current professional where there are no columns to drop on', () => {
    const decision = toMoveDecision({
      event: entry,
      start: START,
      end: END,
      services: [service]
    })

    expect(decision).toEqual({
      kind: MoveDecisionEnum.MOVE,
      move: { appointment, start: START, end: END, professionalId: 'pro-1' }
    })
  })

  it('blocks the appointment even where it already is once the catalogue drops it', () => {
    const decision = toMoveDecision({
      event: entry,
      start: START,
      end: END,
      services: [{ ...service, professionalIds: ['pro-2'] }]
    })

    expect(decision).toEqual({
      kind: MoveDecisionEnum.BLOCKED,
      blocked: { appointment, professionalId: 'pro-1' }
    })
  })

  it('ignores anything that is not an appointment', () => {
    expect(
      toMoveDecision({
        event: { ...entry, kind: AgendaEntryKindEnum.BLOCK, appointment: undefined },
        start: START,
        end: END,
        resourceId: 'pro-1',
        services: [service]
      })
    ).toBeNull()
  })
})
