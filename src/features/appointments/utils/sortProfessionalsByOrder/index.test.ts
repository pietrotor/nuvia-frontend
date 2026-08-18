import { describe, expect, it } from 'vitest'

import { sortProfessionalsByOrder } from './index'

describe('sortProfessionalsByOrder', () => {
  it('orders by the saved id list', () => {
    const professionals = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
    expect(sortProfessionalsByOrder(professionals, ['c', 'a', 'b'])).toEqual([
      { id: 'c' },
      { id: 'a' },
      { id: 'b' }
    ])
  })

  it('keeps unknown ids after the known ones, preserving their relative order', () => {
    const professionals = [{ id: 'x' }, { id: 'a' }, { id: 'y' }, { id: 'b' }]
    expect(sortProfessionalsByOrder(professionals, ['b', 'a'])).toEqual([
      { id: 'b' },
      { id: 'a' },
      { id: 'x' },
      { id: 'y' }
    ])
  })

  it('returns the same list when there is nothing to sort', () => {
    const professionals = [{ id: 'a' }]
    expect(sortProfessionalsByOrder(professionals, ['a', 'b'])).toBe(
      professionals
    )
  })
})
