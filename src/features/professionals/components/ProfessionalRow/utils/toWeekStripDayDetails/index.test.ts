import { describe, expect, it } from 'vitest'

import type { IProfessionalBranchAssignment } from '@/features/professionals/types'
import type { TWeeklyHours } from '@/types/schedule.types'

import { toWeekStripDayDetails } from './index'

const CLOSED_WEEK: TWeeklyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
}

describe('toWeekStripDayDetails', () => {
  it('keeps each branch range separate for the day tooltip', () => {
    const assignments: IProfessionalBranchAssignment[] = [
      {
        branchId: 'centre',
        branchName: 'Centro',
        isActive: true,
        weeklyHours: {
          ...CLOSED_WEEK,
          mon: { start: '09:00', end: '13:00' }
        }
      },
      {
        branchId: 'north',
        branchName: 'Norte',
        isActive: true,
        weeklyHours: {
          ...CLOSED_WEEK,
          mon: { start: '14:00', end: '18:00' }
        }
      }
    ]

    expect(toWeekStripDayDetails(assignments).mon).toEqual([
      {
        label: 'Centro',
        hours: { start: '09:00', end: '13:00' }
      },
      {
        label: 'Norte',
        hours: { start: '14:00', end: '18:00' }
      }
    ])
  })
})
