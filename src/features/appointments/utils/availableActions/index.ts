import { APPOINTMENT_ACTIONS_BY_STATUS } from '../../constants'
import type { AppointmentActionEnum, AppointmentStatusEnum } from '../../types'

/**
 * The single place that answers what can be done to an appointment. Every screen asks
 * here instead of testing the status inline, so the mirror of the domain state machine
 * cannot drift from one component to another.
 */
export const availableActions = (
  status: AppointmentStatusEnum
): AppointmentActionEnum[] => APPOINTMENT_ACTIONS_BY_STATUS[status]
