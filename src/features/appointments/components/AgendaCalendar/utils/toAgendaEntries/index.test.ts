import { describe, expect, it } from 'vitest'

import type { IProfessional } from '@/features/professionals'

import {
  AppointmentStatusEnum,
  type IAppointment,
  type IScheduleBlock
} from '../../../../types'
import { AgendaEntryKindEnum } from '../../types'
import { toAgendaEntries } from '.'

const TIME_ZONE = 'America/La_Paz'

const professionals: IProfessional[] = [
  {
    id: 'pro-1',
    name: 'Ana',
    specialty: null,
    bio: null,
    isActive: true,
    avatarUrl: null
  },
  {
    id: 'pro-2',
    name: 'Beto',
    specialty: null,
    bio: null,
    isActive: true,
    avatarUrl: null
  }
]

const appointment = (
  overrides: Partial<IAppointment> & Pick<IAppointment, 'id'>
): IAppointment => ({
  startsAt: '2026-08-10T15:00:00.000Z',
  endsAt: '2026-08-10T16:00:00.000Z',
  status: AppointmentStatusEnum.CONFIRMED,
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

const block = (
  overrides: Partial<IScheduleBlock> & Pick<IScheduleBlock, 'id'>
): IScheduleBlock => ({
  startsAt: '2026-08-10T12:00:00.000Z',
  endsAt: '2026-08-10T13:00:00.000Z',
  reason: 'Almuerzo',
  isActive: true,
  professional: null,
  ...overrides
})

describe('toAgendaEntries', () => {
  it('repeats a business-wide block on every day column', () => {
    const entries = toAgendaEntries({
      appointments: [],
      blocks: [block({ id: 'b1' })],
      professionals,
      timeZone: TIME_ZONE,
      expandBusinessBlocks: true
    })

    const blockEntries = entries.filter(
      entry => entry.kind === AgendaEntryKindEnum.BLOCK
    )

    expect(blockEntries).toHaveLength(2)
    expect(blockEntries.map(entry => entry.resourceId).sort()).toEqual([
      'pro-1',
      'pro-2'
    ])
  })

  it('draws a business-wide block once when the grid has a single column', () => {
    const entries = toAgendaEntries({
      appointments: [],
      blocks: [block({ id: 'b1' })],
      professionals,
      timeZone: TIME_ZONE,
      expandBusinessBlocks: false
    })

    const blockEntries = entries.filter(
      entry => entry.kind === AgendaEntryKindEnum.BLOCK
    )

    expect(blockEntries).toHaveLength(1)
    expect(blockEntries[0]?.id).toBe('b1-business')
  })

  it('keeps a professional block on that column only', () => {
    const entries = toAgendaEntries({
      appointments: [],
      blocks: [
        block({
          id: 'b2',
          professional: { id: 'pro-2', name: 'Beto' }
        })
      ],
      professionals,
      timeZone: TIME_ZONE,
      expandBusinessBlocks: true
    })

    expect(entries).toHaveLength(1)
    expect(entries[0]?.resourceId).toBe('pro-2')
  })

  it('maps appointments without inventing columns', () => {
    const entries = toAgendaEntries({
      appointments: [appointment({ id: 'a1' })],
      blocks: [],
      professionals,
      timeZone: TIME_ZONE
    })

    expect(entries).toHaveLength(1)
    expect(entries[0]?.kind).toBe(AgendaEntryKindEnum.APPOINTMENT)
    expect(entries[0]?.resourceId).toBe('pro-1')
  })
})
