import { describe, expect, it } from 'vitest'

import { droppedDurationMinutes, durationOptions } from '.'

describe('durationOptions', () => {
  it('offers half an hour either way around the catalog length', () => {
    expect(
      durationOptions({ catalogMinutes: 60, currentMinutes: 60 })
    ).toEqual([30, 45, 60, 75, 90])
  })

  it('keeps the catalog length reachable when the service is off the grid', () => {
    expect(
      durationOptions({ catalogMinutes: 20, currentMinutes: 20 })
    ).toContain(20)
  })

  it('includes the span the booking has right now', () => {
    expect(
      durationOptions({ catalogMinutes: 60, currentMinutes: 180 })
    ).toEqual([30, 45, 60, 75, 90, 180])
  })

  it('drops lengths below the grid step', () => {
    expect(
      durationOptions({ catalogMinutes: 15, currentMinutes: 15 })
    ).toEqual([15, 30, 45])
  })
})

describe('droppedDurationMinutes', () => {
  it('leaves an off-grid span alone when the drag only moved the card', () => {
    expect(
      droppedDurationMinutes({ draggedMinutes: 20, currentMinutes: 20 })
    ).toBe(20)
  })

  it('snaps the span to the grid when the card was stretched', () => {
    expect(
      droppedDurationMinutes({ draggedMinutes: 65, currentMinutes: 45 })
    ).toBe(60)
  })
})
