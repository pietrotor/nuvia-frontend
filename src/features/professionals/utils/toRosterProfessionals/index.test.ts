import { describe, expect, it } from 'vitest'

import type { IBranch, IBranchAssignment } from '@/features/branches'
import type { TWeeklyHours } from '@/types/schedule.types'

import type { IProfessional } from '../../types'
import { toRosterProfessionals } from './index'

const CLOSED_WEEK: TWeeklyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
}

const centreHours: TWeeklyHours = {
  ...CLOSED_WEEK,
  mon: { start: '09:00', end: '13:00' }
}

const northHours: TWeeklyHours = {
  ...CLOSED_WEEK,
  tue: { start: '14:00', end: '18:00' }
}

const branches: IBranch[] = [
  {
    id: 'centre',
    name: 'Centro',
    slug: 'centro',
    address: null,
    mapsUrl: null,
    phone: null,
    weeklyHours: CLOSED_WEEK,
    timezone: null,
    isPrimary: true,
    isActive: true
  },
  {
    id: 'north',
    name: 'Norte',
    slug: 'norte',
    address: null,
    mapsUrl: null,
    phone: null,
    weeklyHours: CLOSED_WEEK,
    timezone: null,
    isPrimary: false,
    isActive: true
  }
]

const professionals: IProfessional[] = [
  {
    id: 'ana',
    name: 'Ana',
    specialty: null,
    bio: null,
    avatarUrl: null,
    isActive: true
  },
  {
    id: 'bea',
    name: 'Bea',
    specialty: null,
    bio: null,
    avatarUrl: null,
    isActive: false
  },
  {
    id: 'cami',
    name: 'Cami',
    specialty: null,
    bio: null,
    avatarUrl: null,
    isActive: true
  }
]

const assignments: IBranchAssignment[] = [
  {
    branchId: 'centre',
    professionalId: 'ana',
    weeklyHours: centreHours,
    isActive: true
  },
  {
    branchId: 'north',
    professionalId: 'ana',
    weeklyHours: northHours,
    isActive: true
  },
  {
    branchId: 'centre',
    professionalId: 'bea',
    weeklyHours: centreHours,
    isActive: true
  },
  {
    branchId: 'north',
    professionalId: 'cami',
    weeklyHours: northHours,
    isActive: false
  }
]

describe('toRosterProfessionals', () => {
  it('keeps the full catalogue and unions working days in the all-branches view', () => {
    const roster = toRosterProfessionals(
      professionals,
      branches,
      assignments,
      null
    )

    expect(roster.map(item => item.id)).toEqual(['ana', 'bea', 'cami'])
    expect(roster[0]?.scopeAssignments).toHaveLength(2)
    expect(roster[0]?.weeklyHours.mon).toEqual(centreHours.mon)
    expect(roster[0]?.weeklyHours.tue).toEqual(northHours.tue)
    expect(roster[1]?.isActiveInScope).toBe(false)
    expect(roster[2]?.isActiveInScope).toBe(false)
  })

  it('filters by assignment while preserving an inactive relationship for reactivation', () => {
    const roster = toRosterProfessionals(
      professionals,
      branches,
      assignments,
      'north'
    )

    expect(roster.map(item => item.id)).toEqual(['ana', 'cami'])
    expect(roster[1]?.scopeAssignments[0]?.isActive).toBe(false)
    expect(roster[1]?.weeklyHours.tue).toEqual(northHours.tue)
    expect(roster[1]?.isActiveInScope).toBe(false)
  })
})
