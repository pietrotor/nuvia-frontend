import { describe, expect, it } from 'vitest'

import { toDayReading } from './index'

describe('toDayReading', () => {
  it('reads a single shift without naming the branch', () => {
    expect(
      toDayReading(
        'Lunes',
        [{ hours: { start: '09:00', end: '19:00' } }],
        'Cerrado'
      )
    ).toBe('Lunes: 09:00 a 19:00')
  })

  it('names each branch when the day is shared', () => {
    expect(
      toDayReading(
        'Martes',
        [
          { label: 'Centro', hours: { start: '09:00', end: '13:00' } },
          { label: 'Norte', hours: null }
        ],
        'Cerrado'
      )
    ).toBe('Martes: Centro, 09:00 a 13:00; Norte, Cerrado')
  })
})
