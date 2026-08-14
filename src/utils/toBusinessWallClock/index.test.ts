import { describe, expect, it } from 'vitest'

import { toBusinessWallClock } from '.'

const LA_PAZ = 'America/La_Paz'
const SANTIAGO = 'America/Santiago'

const readAs = (date: Date) => ({
  day: date.getDate(),
  hour: date.getHours(),
  minute: date.getMinutes()
})

describe('toBusinessWallClock', () => {
  it('shows the hour of the business, whatever timezone the browser is in', () => {
    expect(readAs(toBusinessWallClock('2026-08-10T19:00:00.000Z', LA_PAZ))).toEqual(
      { day: 10, hour: 15, minute: 0 }
    )
  })

  it('rolls back to the previous day when the business is still on it', () => {
    // 02:00 UTC is 22:00 of the day before in La Paz, and the grid must draw it there.
    expect(readAs(toBusinessWallClock('2026-08-11T02:00:00.000Z', LA_PAZ))).toEqual(
      { day: 10, hour: 22, minute: 0 }
    )
  })

  it('applies the offset in force on each side of a daylight saving change', () => {
    expect(
      readAs(toBusinessWallClock('2026-09-04T19:00:00.000Z', SANTIAGO))
    ).toEqual({ day: 4, hour: 15, minute: 0 })
    expect(
      readAs(toBusinessWallClock('2026-09-08T18:00:00.000Z', SANTIAGO))
    ).toEqual({ day: 8, hour: 15, minute: 0 })
  })
})
