import { describe, expect, it } from 'vitest'

import { isServiceFocusDimmed } from '.'

describe('isServiceFocusDimmed', () => {
  it('never dims when there is no service focus', () => {
    expect(
      isServiceFocusDimmed({ serviceId: 'svc-1', focusServiceIds: [] })
    ).toBe(false)
  })

  it('keeps focused appointments bright', () => {
    expect(
      isServiceFocusDimmed({
        serviceId: 'svc-1',
        focusServiceIds: ['svc-1', 'svc-2']
      })
    ).toBe(false)
  })

  it('dims appointments of other services while a focus is on', () => {
    expect(
      isServiceFocusDimmed({
        serviceId: 'svc-9',
        focusServiceIds: ['svc-1']
      })
    ).toBe(true)
  })
})
