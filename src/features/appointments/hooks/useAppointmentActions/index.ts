import { useCallback, useState } from 'react'

import { useNotifications } from '@/hooks/useNotifications'
import { getApiError } from '@/utils/getApiError'

import {
  APPOINTMENT_ACTION_META,
  APPOINTMENT_DURATION_COPY
} from '../../constants'
import { useAttendAppointment } from '../../services/useAttendAppointment'
import { useCancelAppointment } from '../../services/useCancelAppointment'
import { useNoShowAppointment } from '../../services/useNoShowAppointment'
import { useRescheduleAppointment } from '../../services/useRescheduleAppointment'
import {
  AppointmentActionEnum,
  type IRescheduleAppointmentPayload
} from '../../types'

interface IUseAppointmentActionsInput {
  /** Runs after any action succeeds, so the caller can close what it opened. */
  onDone?: () => void
  /** Runs after any action is rejected, to undo whatever was shown ahead of time. */
  onFailed?: () => void
}

export interface IUseAppointmentActionsResult {
  /** Runs the yes-or-no actions. Rescheduling goes through `reschedule`. */
  run: (
    appointmentId: string,
    action: AppointmentActionEnum,
    reason?: string
  ) => void
  reschedule: (payload: IRescheduleAppointmentPayload) => void
  /**
   * Same endpoint as `reschedule`, for the change that keeps the hour and only makes the
   * slot shorter or longer. It says so when it succeeds: nothing was moved.
   */
  changeDuration: (payload: IRescheduleAppointmentPayload) => void
  isPending: boolean
  /**
   * True when the last cancel or move fell outside the policy window. It stays until the
   * next action so the drawer can keep the warning on screen.
   */
  depositAtRisk: boolean
  clearDepositWarning: () => void
}

/**
 * The single place that turns an action of the table into an API call. Screens ask for
 * `run(id, action)` and never learn which endpoint each one hits, so a new action means
 * a new row here and in the table, and no component changes.
 */
export const useAppointmentActions = ({
  onDone,
  onFailed
}: IUseAppointmentActionsInput = {}): IUseAppointmentActionsResult => {
  const { addSuccessNotification, addErrorNotification } = useNotifications()
  const [depositAtRisk, setDepositAtRisk] = useState(false)

  const notifyFailure = useCallback(
    (error: unknown) => {
      // The API already wrote the reason, in Spanish and for this business.
      addErrorNotification(getApiError(error).message)
      onFailed?.()
    },
    [addErrorNotification, onFailed]
  )

  const succeed = useCallback(
    (action: AppointmentActionEnum, atRisk = false) => {
      addSuccessNotification(APPOINTMENT_ACTION_META[action].successMessage)
      setDepositAtRisk(atRisk)
      onDone?.()
    },
    [addSuccessNotification, onDone]
  )

  const attendMutation = useAttendAppointment({
    config: {
      onSuccess: () => succeed(AppointmentActionEnum.ATTEND),
      onError: notifyFailure
    }
  })

  const noShowMutation = useNoShowAppointment({
    config: {
      onSuccess: () => succeed(AppointmentActionEnum.NO_SHOW),
      onError: notifyFailure
    }
  })

  const cancelMutation = useCancelAppointment({
    config: {
      onSuccess: change =>
        succeed(AppointmentActionEnum.CANCEL, change.depositAtRisk),
      onError: notifyFailure
    }
  })

  const rescheduleMutation = useRescheduleAppointment({
    config: {
      onSuccess: change =>
        succeed(AppointmentActionEnum.RESCHEDULE, change.depositAtRisk),
      onError: notifyFailure
    }
  })

  const durationMutation = useRescheduleAppointment({
    config: {
      onSuccess: change => {
        addSuccessNotification(APPOINTMENT_DURATION_COPY.updated)
        setDepositAtRisk(change.depositAtRisk)
        onDone?.()
      },
      onError: notifyFailure
    }
  })

  const run = useCallback(
    (appointmentId: string, action: AppointmentActionEnum, reason?: string) => {
      if (action === AppointmentActionEnum.ATTEND) {
        attendMutation.mutate(appointmentId)
        return
      }

      if (action === AppointmentActionEnum.NO_SHOW) {
        noShowMutation.mutate(appointmentId)
        return
      }

      if (action === AppointmentActionEnum.CANCEL) {
        cancelMutation.mutate({ id: appointmentId, reason })
      }
    },
    [attendMutation, noShowMutation, cancelMutation]
  )

  return {
    run,
    reschedule: rescheduleMutation.mutate,
    changeDuration: durationMutation.mutate,
    isPending:
      attendMutation.isPending ||
      noShowMutation.isPending ||
      cancelMutation.isPending ||
      rescheduleMutation.isPending ||
      durationMutation.isPending,
    depositAtRisk,
    clearDepositWarning: useCallback(() => setDepositAtRisk(false), [])
  }
}
