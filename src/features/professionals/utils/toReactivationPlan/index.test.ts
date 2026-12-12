import { describe, expect, it } from 'vitest'

import type { TWeeklyHours } from '@/types/schedule.types'

import type {
  IProfessionalBranchAssignment,
  ITeamRosterProfessional
} from '../../types'
import { canReactivate, toReactivationPlan } from './index'

const WEEK: TWeeklyHours = {
  mon: { start: '09:00', end: '19:00' },
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null
}

const assignment = (
  branchId: string,
  isActive: boolean
): IProfessionalBranchAssignment => ({
  branchId,
  branchName: branchId,
  isActive,
  weeklyHours: WEEK
})

const professional = (
  isActive: boolean,
  branchAssignments: IProfessionalBranchAssignment[]
): ITeamRosterProfessional => ({
  id: 'pro',
  name: 'Cami',
  specialty: null,
  bio: null,
  avatarUrl: null,
  isActive,
  branchAssignments,
  scopeAssignments: branchAssignments,
  weeklyHours: WEEK,
  isActiveInScope:
    isActive && branchAssignments.some(item => item.isActive)
})

describe('toReactivationPlan', () => {
  it('brings back the assignments of someone with no active branch, without a branch filter', () => {
    const plan = toReactivationPlan(
      professional(true, [assignment('centre', false), assignment('north', false)]),
      null
    )

    expect(plan.restoreProfessional).toBe(false)
    expect(plan.assignments.map(item => item.branchId)).toEqual([
      'centre',
      'north'
    ])
    expect(canReactivate(plan)).toBe(true)
  })

  it('restores the catalogue flag and the branch in one plan', () => {
    const plan = toReactivationPlan(
      professional(false, [assignment('centre', false)]),
      'centre'
    )

    expect(plan.restoreProfessional).toBe(true)
    expect(plan.assignments.map(item => item.branchId)).toEqual(['centre'])
  })

  it('leaves branches somebody emptied on purpose alone', () => {
    const plan = toReactivationPlan(
      professional(false, [assignment('centre', true), assignment('north', false)]),
      null
    )

    expect(plan.restoreProfessional).toBe(true)
    expect(plan.assignments).toEqual([])
  })

  it('only touches the branch in view when one is selected', () => {
    const plan = toReactivationPlan(
      professional(true, [assignment('centre', false), assignment('north', false)]),
      'north'
    )

    expect(plan.assignments.map(item => item.branchId)).toEqual(['north'])
  })

  it('has nothing to offer for someone already on the book', () => {
    const plan = toReactivationPlan(
      professional(true, [assignment('centre', true)]),
      'centre'
    )

    expect(canReactivate(plan)).toBe(false)
  })
})
