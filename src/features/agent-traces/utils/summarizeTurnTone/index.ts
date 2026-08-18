import type { IAgentTraceSummary, TTraceTone } from '../../types'

/**
 * Tone for the thread chip, computed from the summary alone: enough to know which turns
 * deserve a click without loading every trace.
 */
export const summarizeTurnTone = (summary: IAgentTraceSummary): TTraceTone => {
  if (
    summary.outcome === 'failed' ||
    summary.outcome === 'max_rounds' ||
    summary.outcome.startsWith('handoff')
  ) {
    return 'error'
  }
  if (summary.errorCount > 0 || summary.outcome.startsWith('skipped')) {
    return 'warning'
  }
  return 'ok'
}
