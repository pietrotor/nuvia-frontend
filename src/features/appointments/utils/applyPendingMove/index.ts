import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'

import type { IAgendaMove } from '../../components/AgendaCalendar/types'
import type { IAppointment, IAppointmentProfessional } from '../../types'

interface IApplyPendingMoveInput {
  appointments: IAppointment[]
  move: IAgendaMove | null
  timeZone: string
  /** Whoever is taking the appointment, resolved by the caller from the team list. */
  professional?: IAppointmentProfessional
}

/**
 * Redraws one appointment where it was dropped while the server is being asked. The card
 * stays under the cursor instead of snapping back for a moment, and dropping the pending
 * move is all it takes to undo it when the answer is no.
 */
export const applyPendingMove = ({
  appointments,
  move,
  timeZone,
  professional
}: IApplyPendingMoveInput): IAppointment[] => {
  if (!move) return appointments

  return appointments.map(appointment =>
    appointment.id === move.appointment.id
      ? {
          ...appointment,
          startsAt: fromBusinessWallClock(move.start, timeZone),
          endsAt: fromBusinessWallClock(move.end, timeZone),
          professional: professional ?? appointment.professional
        }
      : appointment
  )
}
