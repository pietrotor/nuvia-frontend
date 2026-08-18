import { OUTCOME_LABELS, TURN_CHIP_COPY } from '../../constants'
import type { IAgentTraceSummary } from '../../types'

/** One line per turn in the thread, so the broken turn is visible before opening it. */
export const summarizeTurnLabel = (summary: IAgentTraceSummary): string => {
  if (summary.outcome !== 'answered') return OUTCOME_LABELS[summary.outcome]
  if (summary.errorCount > 0) return TURN_CHIP_COPY.answeredToolError
  if (summary.toolCalls === 0) return TURN_CHIP_COPY.answeredNoTools
  return TURN_CHIP_COPY.answeredWithTools
}
