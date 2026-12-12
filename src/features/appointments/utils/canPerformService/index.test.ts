import { describe, expect, it } from 'vitest'

import type { IService } from '@/features/services'

import { canPerformService } from '.'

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

const services = [service('svc-1', ['pro-1', 'pro-2']), service('svc-2', [])]

describe('canPerformService', () => {
  it('accepts a professional listed in the catalogue of the service', () => {
    expect(
      canPerformService({ services, serviceId: 'svc-1', professionalId: 'pro-2' })
    ).toBe(true)
  })

  it('rejects a professional the service does not list', () => {
    expect(
      canPerformService({ services, serviceId: 'svc-1', professionalId: 'pro-9' })
    ).toBe(false)
  })

  it('rejects everyone when the service has nobody assigned', () => {
    expect(
      canPerformService({ services, serviceId: 'svc-2', professionalId: 'pro-1' })
    ).toBe(false)
  })

  it('lets an unknown service through, so the API stays the one that decides', () => {
    expect(
      canPerformService({ services, serviceId: 'retired', professionalId: 'pro-1' })
    ).toBe(true)

    expect(
      canPerformService({ services: [], serviceId: 'svc-1', professionalId: 'pro-1' })
    ).toBe(true)
  })
})
