import { describe, expect, it } from 'vitest'

import type { IService } from '@/features/services'

import { filterProfessionalsByServices } from '.'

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
  clientChoosesProfessional: false,
  isActive: true,
  bookingQuestions: []
})

const professionals = [{ id: 'pro-1' }, { id: 'pro-2' }, { id: 'pro-3' }]

describe('filterProfessionalsByServices', () => {
  it('returns the whole team when no service is focused', () => {
    expect(
      filterProfessionalsByServices({
        professionals,
        services: [service('svc-1', ['pro-1'])],
        serviceIds: []
      })
    ).toEqual(professionals)
  })

  it('keeps people who perform the focused service', () => {
    expect(
      filterProfessionalsByServices({
        professionals,
        services: [service('svc-1', ['pro-2', 'pro-1'])],
        serviceIds: ['svc-1']
      })
    ).toEqual([{ id: 'pro-1' }, { id: 'pro-2' }])
  })

  it('keeps people who perform any of several focused services', () => {
    expect(
      filterProfessionalsByServices({
        professionals,
        services: [
          service('svc-1', ['pro-1']),
          service('svc-2', ['pro-3'])
        ],
        serviceIds: ['svc-1', 'svc-2']
      })
    ).toEqual([{ id: 'pro-1' }, { id: 'pro-3' }])
  })

  it('answers empty when nobody performs the focused services', () => {
    expect(
      filterProfessionalsByServices({
        professionals,
        services: [service('svc-1', [])],
        serviceIds: ['svc-1']
      })
    ).toEqual([])
  })
})
