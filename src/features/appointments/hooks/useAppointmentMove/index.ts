import { useCallback, useMemo, useState } from 'react'

import type { IProfessional } from '@/features/professionals'
import { useNotifications } from '@/hooks/useNotifications'
import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'

import type {
  IAgendaBlockedMove,
  IAgendaMove
} from '../../components/AgendaCalendar/types'
import { MOVE_BLOCKED_MESSAGE } from '../../constants'
import type { IAppointment, IAppointmentProfessional } from '../../types'
import { applyPendingMove } from '../../utils/applyPendingMove'
import {
  droppedDurationMinutes,
  minutesBetweenDates,
  minutesBetweenIso
} from '../../utils/appointmentDuration'
import {
  toAppointmentMoveSummary,
  type IAppointmentMoveSummary
} from '../../utils/toAppointmentMoveSummary'
import { useAppointmentActions } from '../useAppointmentActions'

interface IUseAppointmentMoveInput {
  timeZone: string
  professionals: IProfessional[]
}

/** Null while the appointment stays with the same person: only a handover is announced. */
const handoverOf = (
  move: IAgendaMove,
  professionals: IProfessional[]
): IAppointmentProfessional | undefined =>
  move.professionalId === move.appointment.professional.id
    ? undefined
    : professionals.find(({ id }) => id === move.professionalId)

export interface IUseAppointmentMoveResult {
  /** Hand this to the calendar: it records the drop without committing it. */
  start: (move: IAgendaMove) => void
  /** The drop landed on somebody who cannot take it: nothing is asked, only said. */
  reject: (blocked: IAgendaBlockedMove) => void
  /** Draws the pending move on the grid while the server is being asked. */
  preview: (appointments: IAppointment[]) => IAppointment[]
  /** What the drop changed, and null when there is nothing to confirm. */
  summary: IAppointmentMoveSummary | null
  confirm: () => void
  dismiss: () => void
  isPending: boolean
  depositAtRisk: boolean
  clearDepositWarning: () => void
}

/**
 * The drag-and-drop half of rescheduling. A drop is shown right away but only saved once
 * confirmed, and anything the server refuses puts the card back where it was: the grid
 * never keeps showing an hour the business did not accept.
 */
export const useAppointmentMove = ({
  timeZone,
  professionals
}: IUseAppointmentMoveInput): IUseAppointmentMoveResult => {
  const [move, setMove] = useState<IAgendaMove | null>(null)
  const { addWarningNotification } = useNotifications()

  const clearMove = useCallback(() => setMove(null), [])

  const reject = useCallback(
    ({ appointment, professionalId }: IAgendaBlockedMove) => {
      const professional = professionals.find(
        ({ id }) => id === professionalId
      )

      addWarningNotification(
        MOVE_BLOCKED_MESSAGE(
          professional?.name ?? appointment.professional.name,
          appointment.service.name
        )
      )
    },
    [professionals, addWarningNotification]
  )

  const { reschedule, isPending, depositAtRisk, clearDepositWarning } =
    useAppointmentActions({ onDone: clearMove, onFailed: clearMove })

  const handover = useMemo(
    () => (move ? handoverOf(move, professionals) : undefined),
    [move, professionals]
  )

  /**
   * A drop that changed nothing is how somebody undoes a drag they thought better of: the
   * card goes back where it was and no question is asked.
   */
  const start = useCallback(
    (next: IAgendaMove) => {
      const summary = toAppointmentMoveSummary({
        move: next,
        timeZone,
        professional: handoverOf(next, professionals)
      })

      if (summary) setMove(next)
    },
    [timeZone, professionals]
  )

  const summary = useMemo(
    () =>
      move
        ? toAppointmentMoveSummary({ move, timeZone, professional: handover })
        : null,
    [move, timeZone, handover]
  )

  /* Tied to the summary and not to the drop: a change nobody is being asked about must not
   * stay drawn on the grid either. */
  const preview = useCallback(
    (appointments: IAppointment[]) =>
      applyPendingMove({
        appointments,
        move: summary ? move : null,
        timeZone,
        professional: handover
      }),
    [move, summary, timeZone, handover]
  )

  const confirm = useCallback(() => {
    if (!move) return

    reschedule({
      id: move.appointment.id,
      startsAt: fromBusinessWallClock(move.start, timeZone),
      professionalId: handover?.id,
      // Always send the span of the bar on screen: a drag-move keeps a custom length,
      // and a resize updates it. Omitting would let a catalog change rewrite old spans.
      durationMinutes: droppedDurationMinutes({
        draggedMinutes: minutesBetweenDates(move.start, move.end),
        currentMinutes: minutesBetweenIso(
          move.appointment.startsAt,
          move.appointment.endsAt
        )
      })
    })
  }, [move, timeZone, handover, reschedule])

  return {
    start,
    reject,
    preview,
    summary,
    confirm,
    dismiss: clearMove,
    isPending,
    depositAtRisk,
    clearDepositWarning
  }
}
