import { AGENT_TRACES_COPY } from '../../../../constants'
import type { ITraceRound } from '../../../../types'
import { formatDuration } from '../../../../utils/formatDuration'

/** Latency, model and tokens of the round, skipping whatever the provider did not report. */
export const describeRoundMeta = (round: ITraceRound): string | null => {
  const response = round.response
  if (!response) return null

  const parts = [formatDuration(response.latencyMs)]
  if (response.model) parts.push(response.model)
  if (response.usage) {
    parts.push(
      `${AGENT_TRACES_COPY.tokens} ${response.usage.promptTokens ?? 0}/${
        response.usage.completionTokens ?? 0
      }`
    )
  }

  return parts.join(' · ')
}
