import { describe, expect, it } from 'vitest'

import type { IService } from '@/features/services'

import { eligibleProfessionals } from '.'

const service = (id: string, professionalIds: string[]): IService => ({
  id,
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
  professionalIds,
  bookingQuestions: [],
  clientChoosesProfessional: false,
  isActive: true
})

const professionals = [{ id: 'pro-1' }, { id: 'pro-2' }, { id: 'pro-3' }]

describe('eligibleProfessionals', () => {
  it('keeps only the people the service lists', () => {
    expect(
      eligibleProfessionals({
        professionals,
        services: [service('svc-1', ['pro-3', 'pro-1'])],
        serviceId: 'svc-1'
      })
    ).toEqual([{ id: 'pro-1' }, { id: 'pro-3' }])
  })

  it('answers empty when nobody performs the service', () => {
    expect(
      eligibleProfessionals({
        professionals,
        services: [service('svc-1', [])],
        serviceId: 'svc-1'
      })
    ).toEqual([])
  })

  it('keeps the whole team while the catalogue is unknown', () => {
    expect(
      eligibleProfessionals({ professionals, services: [], serviceId: 'svc-1' })
    ).toEqual(professionals)
  })
})
