import { describe, expect, it } from 'vitest'

import type { TWeeklyHours } from '@/types/schedule.types'

import { toDayDetails } from './index'

const CLOSED_WEEK: TWeeklyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
}

describe('toDayDetails', () => {
  it('drops the branch name when there is only one place to talk about', () => {
    const weeklyHours: TWeeklyHours = {
      ...CLOSED_WEEK,
      mon: { start: '09:00', end: '19:00' }
    }

    expect(
      toDayDetails('mon', weeklyHours, {
        mon: [{ label: 'Centro', hours: { start: '09:00', end: '19:00' } }]
      })
    ).toEqual([{ hours: { start: '09:00', end: '19:00' } }])
  })

  it('keeps every branch apart when the day is shared', () => {
    const details = [
      { label: 'Centro', hours: { start: '09:00', end: '13:00' } },
      { label: 'Norte', hours: null }
    ]

    expect(toDayDetails('tue', CLOSED_WEEK, { tue: details })).toEqual(details)
  })

  it('falls back to the strip hours when nobody hands details', () => {
    const weeklyHours: TWeeklyHours = {
      ...CLOSED_WEEK,
      sat: { start: '10:00', end: '14:00' }
    }

    expect(toDayDetails('sat', weeklyHours)).toEqual([
      { hours: { start: '10:00', end: '14:00' } }
    ])
    expect(toDayDetails('sun', weeklyHours)).toEqual([{ hours: null }])
  })
})
