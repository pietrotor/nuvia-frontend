import { canPerformService } from '../../../../utils/canPerformService'
import {
  MoveDecisionEnum,
  type IToMoveDecisionInput,
  type TMoveDecision
} from './types'

/**
 * What a drop on the grid means, before anything is shown or asked. Null for whatever is
 * not an appointment, blocked when the column belongs to somebody who does not perform
 * the service — a move the API refuses, so it is stopped here instead of being confirmed
 * and then undone.
 */
export const toMoveDecision = ({
  event,
  start,
  end,
  resourceId,
  services
}: IToMoveDecisionInput): TMoveDecision | null => {
  const { appointment } = event
  if (!appointment) return null

  // Outside the day view there are no columns, so the professional does not change.
  const professionalId = resourceId ?? appointment.professional.id

  if (
    !canPerformService({
      services,
      serviceId: appointment.service.id,
      professionalId
    })
  ) {
    return {
      kind: MoveDecisionEnum.BLOCKED,
      blocked: { appointment, professionalId }
    }
  }

  return {
    kind: MoveDecisionEnum.MOVE,
    move: { appointment, start, end, professionalId }
  }
}
