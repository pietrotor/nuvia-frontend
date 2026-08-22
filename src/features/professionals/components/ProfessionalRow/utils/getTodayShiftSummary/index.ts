import { PROFESSIONALS_COPY } from '@/features/professionals/constants'
import type { IProfessionalBranchAssignment } from '@/features/professionals/types'
import type { TWeekday } from '@/types/schedule.types'

import type { ITodayShiftSummary } from './types'

export const getTodayShiftSummary = (
  assignments: IProfessionalBranchAssignment[],
  today: TWeekday,
  isActive: boolean
): ITodayShiftSummary => {
  if (!isActive) {
    return { label: PROFESSIONALS_COPY.today.closed, worksToday: false }
  }

  const shifts = assignments.flatMap(assignment => {
    const hours = assignment.isActive ? assignment.weeklyHours[today] : null
    return hours ? [{ ...hours, branchId: assignment.branchId }] : []
  })

  if (shifts.length === 0) {
    return { label: PROFESSIONALS_COPY.today.closed, worksToday: false }
  }

  const firstShift = shifts[0]
  if (!firstShift) {
    return { label: PROFESSIONALS_COPY.today.closed, worksToday: false }
  }

  const ranges = new Set(shifts.map(shift => `${shift.start}-${shift.end}`))
  if (shifts.length === 1) {
    return {
      label: PROFESSIONALS_COPY.today.shift(firstShift.start, firstShift.end),
      worksToday: true
    }
  }

  if (ranges.size === 1) {
    return {
      label: PROFESSIONALS_COPY.today.sameShiftInBranches(
        firstShift.start,
        firstShift.end,
        shifts.length
      ),
      worksToday: true
    }
  }

  return {
    label: PROFESSIONALS_COPY.today.multipleShifts(shifts.length),
    worksToday: true
  }
}
