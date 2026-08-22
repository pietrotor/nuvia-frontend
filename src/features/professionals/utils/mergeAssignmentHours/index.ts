import { WEEKDAYS, type TWeeklyHours } from '@/types/schedule.types'

import type { IProfessionalBranchAssignment } from '../../types'

/**
 * Produces the working-day union for the compact strip. When branches differ, the
 * branch-specific ranges remain available separately for the tooltip.
 */
export const mergeAssignmentHours = (
  assignments: IProfessionalBranchAssignment[]
): TWeeklyHours =>
  Object.fromEntries(
    WEEKDAYS.map(day => [
      day,
      assignments.find(assignment => assignment.weeklyHours[day])?.weeklyHours[
        day
      ] ?? null
    ])
  ) as TWeeklyHours
