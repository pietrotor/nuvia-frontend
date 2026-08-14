import type { IBranchProfessional, TWeekday } from '@/features/branches'

import { toMinutesOfDay } from '../toMinutesOfDay'

// Indexed by `Date.getDay()`, which counts from Sunday.
const WEEKDAY_KEYS: TWeekday[] = [
  'sun',
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat'
]

const isInsideShift = (
  professional: IBranchProfessional,
  slot: Date
): boolean => {
  const shift = professional.weeklyHours[WEEKDAY_KEYS[slot.getDay()]]
  if (!shift) return false

  const minutes = slot.getHours() * 60 + slot.getMinutes()

  return (
    minutes >= toMinutesOfDay(shift.start) &&
    minutes < toMinutesOfDay(shift.end)
  )
}

/**
 * Whether the slot falls inside someone's shift. Slots outside are shaded so nobody books
 * a client at an hour when the salon is closed. Scoped to one professional in the day
 * view, and to anyone working in the week view.
 */
export const isWorkingSlot = (
  professionals: IBranchProfessional[],
  slot: Date,
  professionalId?: string
): boolean => {
  const scope = professionalId
    ? professionals.filter(professional => professional.id === professionalId)
    : professionals

  return scope.some(professional => isInsideShift(professional, slot))
}
