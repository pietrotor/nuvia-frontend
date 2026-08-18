import { DateTime } from 'luxon'
import { useCallback, useMemo, useState } from 'react'

import type { IProfessional } from '@/features/professionals'
import { useNotifications } from '@/hooks/useNotifications'
import { fromBusinessWallClock } from '@/utils/fromBusinessWallClock'

import type {
  IAgendaBlockedMove,
  IAgendaMove
} from '../../components/AgendaCalendar/types'
import {
  APPOINTMENT_ACTION_META,
  MOVE_BLOCKED_MESSAGE
} from '../../constants'
import {
  AppointmentActionEnum,
  type IAppointment,
  type IAppointmentProfessional
} from '../../types'
import { applyPendingMove } from '../../utils/applyPendingMove'
import {
  minutesBetweenDates,
  snapDurationMinutes
} from '../../utils/appointmentDuration'
import { useAppointmentActions } from '../useAppointmentActions'

interface IUseAppointmentMoveInput {
  timeZone: string
  professionals: IProfessional[]
}

export interface IUseAppointmentMoveResult {
  /** Hand this to the calendar: it records the drop without committing it. */
  start: (move: IAgendaMove) => void
  /** The drop landed on somebody who cannot take it: nothing is asked, only said. */
  reject: (blocked: IAgendaBlockedMove) => void
  /** Draws the pending move on the grid while the server is being asked. */
  preview: (appointments: IAppointment[]) => IAppointment[]
  /** The question to confirm, or null when nothing was dropped. */
  question: string | null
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

  // Null while the appointment stays with the same person: only a handover is announced.
  const handover: IAppointmentProfessional | undefined = useMemo(() => {
    if (!move || move.professionalId === move.appointment.professional.id) {
      return undefined
    }

    return professionals.find(({ id }) => id === move.professionalId)
  }, [move, professionals])

  const preview = useCallback(
    (appointments: IAppointment[]) =>
      applyPendingMove({
        appointments,
        move,
        timeZone,
        professional: handover
      }),
    [move, timeZone, handover]
  )

  const question = useMemo(() => {
    if (!move) return null

    const from = DateTime.fromISO(move.appointment.startsAt, {
      zone: timeZone
    }).setLocale('es')
    const to = DateTime.fromJSDate(move.start).setLocale('es')

    return APPOINTMENT_ACTION_META[AppointmentActionEnum.RESCHEDULE].question({
      clientName: move.appointment.client.name,
      time: from.toFormat('HH:mm'),
      target: {
        day: to.toFormat("cccc d 'de' LLLL"),
        time: to.toFormat('HH:mm'),
        professionalName: handover?.name
      }
    })
  }, [move, timeZone, handover])

  const confirm = useCallback(() => {
    if (!move) return

    reschedule({
      id: move.appointment.id,
      startsAt: fromBusinessWallClock(move.start, timeZone),
      professionalId: handover?.id,
      // Always send the span of the bar on screen: a drag-move keeps a custom length,
      // and a resize updates it. Omitting would let a catalog change rewrite old spans.
      durationMinutes: snapDurationMinutes(
        minutesBetweenDates(move.start, move.end)
      )
    })
  }, [move, timeZone, handover, reschedule])

  return {
    start: setMove,
    reject,
    preview,
    question,
    confirm,
    dismiss: clearMove,
    isPending,
    depositAtRisk,
    clearDepositWarning
  }
}
