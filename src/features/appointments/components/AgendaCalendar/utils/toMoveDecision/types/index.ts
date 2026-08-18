import type { IService } from '@/features/services'

import type {
  IAgendaBlockedMove,
  IAgendaEntry,
  IAgendaMove
} from '../../../types'

export enum MoveDecisionEnum {
  MOVE = 'move',
  BLOCKED = 'blocked'
}

export interface IToMoveDecisionInput {
  event: IAgendaEntry
  /** Wall clock in the business timezone, as the grid hands it back. */
  start: Date
  end: Date
  /** Column the card was dropped on. Absent outside the day view, which has no columns. */
  resourceId?: string
  services: IService[]
}

export type TMoveDecision =
  | { kind: MoveDecisionEnum.MOVE; move: IAgendaMove }
  | { kind: MoveDecisionEnum.BLOCKED; blocked: IAgendaBlockedMove }
