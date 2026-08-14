import { describe, expect, it } from 'vitest'

import { toBusinessWallClock } from '../toBusinessWallClock'
import { fromBusinessWallClock } from '.'

// La Paz has no daylight saving; Santiago does, and a Bolivian centre can be configured
// with any zone, so the round trip has to survive both.
const LA_PAZ = 'America/La_Paz'
const SANTIAGO = 'America/Santiago'

const wallClock = (
  year: number,
  month: number,
  day: number,
  hour: number,
  minute = 0
) => new Date(year, month - 1, day, hour, minute, 0, 0)

describe('fromBusinessWallClock', () => {
  it('reads the hour as the business time, not as the browser time', () => {
    expect(fromBusinessWallClock(wallClock(2026, 8, 10, 15), LA_PAZ)).toBe(
      '2026-08-10T19:00:00.000Z'
    )
  })

  it('keeps the minutes of a half hour slot', () => {
    expect(fromBusinessWallClock(wallClock(2026, 8, 10, 9, 30), LA_PAZ)).toBe(
      '2026-08-10T13:30:00.000Z'
    )
  })

  it('returns the instant the grid started from', () => {
    const instant = '2026-08-10T19:00:00.000Z'

    const roundTrip = fromBusinessWallClock(
      toBusinessWallClock(instant, LA_PAZ),
      LA_PAZ
    )

    expect(roundTrip).toBe(instant)
  })

  it('uses the offset in force on each side of a daylight saving change', () => {
    // Santiago moves its clock forward on 2026-09-06: before it is UTC-4, after UTC-3.
    expect(fromBusinessWallClock(wallClock(2026, 9, 4, 15), SANTIAGO)).toBe(
      '2026-09-04T19:00:00.000Z'
    )
    expect(fromBusinessWallClock(wallClock(2026, 9, 8, 15), SANTIAGO)).toBe(
      '2026-09-08T18:00:00.000Z'
    )
  })

  it('survives the round trip across a daylight saving change', () => {
    const beforeChange = '2026-09-04T19:00:00.000Z'
    const afterChange = '2026-09-08T18:00:00.000Z'

    expect(
      fromBusinessWallClock(
        toBusinessWallClock(beforeChange, SANTIAGO),
        SANTIAGO
      )
    ).toBe(beforeChange)
    expect(
      fromBusinessWallClock(
        toBusinessWallClock(afterChange, SANTIAGO),
        SANTIAGO
      )
    ).toBe(afterChange)
  })

  it('moves an hour that the clock skipped to the first one that exists', () => {
    // 00:00 of 2026-09-06 in Santiago does not exist: the clock jumps to 01:00.
    expect(fromBusinessWallClock(wallClock(2026, 9, 6, 0), SANTIAGO)).toBe(
      '2026-09-06T04:00:00.000Z'
    )
  })
})
