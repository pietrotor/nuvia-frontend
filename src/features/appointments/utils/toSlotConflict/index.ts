import { toBusinessWallClock } from '@/utils/toBusinessWallClock'

import { SLOT_HOLDING_STATUSES } from '../../constants'
import {
  SlotConflictEnum,
  type IAppointment,
  type IScheduleBlock
} from '../../types'

interface IToSlotConflictInput {
  appointments: IAppointment[]
  blocks: IScheduleBlock[]
  /** Wall clock in the business timezone, as the grid hands the picked stretch back. */
  start: Date
  end: Date
  /**
   * Column the stretch was picked in. Absent outside the day view, where one column is
   * the whole team and only a business-wide block can speak for everybody.
   */
  professionalId?: string
  timeZone: string
}

/**
 * What already holds the stretch that was picked, so the agenda stops offering to book an
 * hour it is drawing as taken. Answers from what is on the grid and not from availability:
 * a status filter can hide an appointment, and the API is what decides in the end.
 *
 * A conflict never rules out blocking — closing an hour that already has clients in it is
 * precisely what a block is for when a professional cannot come.
 */
export const toSlotConflict = ({
  appointments,
  blocks,
  start,
  end,
  professionalId,
  timeZone
}: IToSlotConflictInput): SlotConflictEnum | null => {
  const startMs = start.getTime()
  const endMs = end.getTime()

  /* Both sides go through the transform the grid draws with, so "already taken" means
   * exactly what is on screen. Half open on purpose: an appointment that ends at 11:00
   * leaves 11:00 free. */
  const overlaps = (from: string, to: string): boolean =>
    toBusinessWallClock(from, timeZone).getTime() < endMs &&
    startMs < toBusinessWallClock(to, timeZone).getTime()

  const isBooked =
    professionalId != null &&
    appointments.some(
      appointment =>
        appointment.professional.id === professionalId &&
        SLOT_HOLDING_STATUSES.includes(appointment.status) &&
        overlaps(appointment.startsAt, appointment.endsAt)
    )
  if (isBooked) return SlotConflictEnum.APPOINTMENT

  const isBlocked = blocks.some(
    block =>
      block.isActive &&
      (block.professional === null ||
        block.professional.id === professionalId) &&
      overlaps(block.startsAt, block.endsAt)
  )

  return isBlocked ? SlotConflictEnum.BLOCK : null
}
