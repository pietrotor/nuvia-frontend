import type { IBranchProfessional } from '@/features/branches'

import { FALLBACK_CLOSING_HOUR, FALLBACK_OPENING_HOUR } from '../../constants'
import { toMinutesOfDay } from '../toMinutesOfDay'

const MINUTES_IN_HOUR = 60
const LAST_HOUR_OF_DAY = 23

/**
 * Vertical range of the grid, taken from the widest shift anyone in the team works. Kept
 * stable across the whole week so the grid does not jump while navigating days.
 */
export const agendaHourBounds = (
  professionals: IBranchProfessional[]
): { min: Date; max: Date } => {
  const shifts = professionals.flatMap(professional =>
    Object.values(professional.weeklyHours).filter(day => day !== null)
  )

  const opensAt = shifts.length
    ? Math.min(
        ...shifts.map(shift =>
          Math.floor(toMinutesOfDay(shift.start) / MINUTES_IN_HOUR)
        )
      )
    : FALLBACK_OPENING_HOUR

  const closesAt = shifts.length
    ? Math.max(
        ...shifts.map(shift =>
          Math.ceil(toMinutesOfDay(shift.end) / MINUTES_IN_HOUR)
        )
      )
    : FALLBACK_CLOSING_HOUR

  const min = new Date()
  min.setHours(opensAt, 0, 0, 0)

  const max = new Date()
  // A shift closing at midnight would wrap to the next day and empty the grid.
  if (closesAt > LAST_HOUR_OF_DAY) max.setHours(LAST_HOUR_OF_DAY, 59, 0, 0)
  else max.setHours(closesAt, 0, 0, 0)

  return { min, max }
}
