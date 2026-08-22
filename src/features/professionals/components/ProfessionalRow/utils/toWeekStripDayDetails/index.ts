import type { IWeekStripDayDetail } from '@/components/WeekStrip/types'
import type { IProfessionalBranchAssignment } from '@/features/professionals/types'
import {
  WEEKDAYS,
  type TWeekday
} from '@/types/schedule.types'

export const toWeekStripDayDetails = (
  assignments: IProfessionalBranchAssignment[]
): Partial<Record<TWeekday, IWeekStripDayDetail[]>> =>
  Object.fromEntries(
    WEEKDAYS.map(day => [
      day,
      assignments.map(assignment => ({
        label: assignment.branchName,
        hours: assignment.weeklyHours[day]
      }))
    ])
  )
