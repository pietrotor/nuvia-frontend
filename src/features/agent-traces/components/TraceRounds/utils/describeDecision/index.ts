import { TRACE_STORY_COPY } from '../../../../constants'
import type { ITraceRound } from '../../../../types'

/** What the model decided on this round, in one sentence: pedir tools o escribir la respuesta. */
export const describeDecision = (round: ITraceRound): string => {
  const toolCalls = round.response?.toolCalls ?? []
  if (toolCalls.length > 0) {
    return TRACE_STORY_COPY.llmAskedTools(toolCalls.map(call => call.name))
  }
  if (round.response?.content) return TRACE_STORY_COPY.llmWroteText
  return TRACE_STORY_COPY.llmSaidNothing
}
