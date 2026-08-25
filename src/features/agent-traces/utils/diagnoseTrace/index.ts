import { SKIPPED_REASONS, VERDICT_COPY } from '../../constants'
import type { IAgentTraceDetail, ITraceStory, ITraceVerdict } from '../../types'

/**
 * Answers the only question this tool exists for: qué pasó en el turno y, si algo salió mal,
 * si la culpa fue del modelo (inventó) o de una herramienta (devolvió mal los datos).
 * Order matters: the hardest failure wins.
 */
export const diagnoseTrace = (
  trace: IAgentTraceDetail,
  story: ITraceStory
): ITraceVerdict => {
  if (trace.outcome.startsWith('skipped')) {
    return {
      tone: 'warning',
      culprit: 'none',
      title: VERDICT_COPY.skipped.title,
      detail: SKIPPED_REASONS[trace.outcome] ?? VERDICT_COPY.skipped.detail,
      evidence: []
    }
  }

  const failedTool = story.tools.find(tool => tool.status === 'error')
  const warningTool = story.tools.find(tool => tool.status === 'warning')
  const scheduleGuard = story.guards.find(
    guard => guard.guard === 'offered_times'
  )
  const claimsGuard = story.guards.find(guard => guard.guard === 'claims')

  if (trace.outcome === 'handoff_schedule') {
    return {
      tone: 'error',
      culprit: 'llm',
      title: VERDICT_COPY.handoffSchedule.title,
      detail: VERDICT_COPY.handoffSchedule.detail,
      evidence: scheduleGuard?.detected ?? []
    }
  }

  if (trace.outcome === 'handoff_incomplete') {
    const guard = story.guards.find(
      guard => guard.guard === 'incomplete_answer'
    )
    return {
      tone: 'error',
      culprit: 'system',
      title: VERDICT_COPY.handoffIncomplete.title,
      detail: VERDICT_COPY.handoffIncomplete.detail,
      evidence: guard?.detected ?? []
    }
  }

  if (trace.outcome === 'handoff_claims') {
    return {
      tone: 'error',
      culprit: 'llm',
      title: VERDICT_COPY.handoffClaims.title,
      detail: VERDICT_COPY.handoffClaims.detail,
      evidence: claimsGuard?.detected ?? []
    }
  }

  if (trace.outcome === 'failed') {
    return failedTool
      ? {
          tone: 'error',
          culprit: 'tool',
          title: VERDICT_COPY.failedTool.title,
          detail: `${failedTool.name}: ${failedTool.error ?? failedTool.summary}`,
          evidence: []
        }
      : {
          tone: 'error',
          culprit: 'system',
          title: VERDICT_COPY.failedSystem.title,
          detail: VERDICT_COPY.failedSystem.detail,
          evidence: []
        }
  }

  if (trace.outcome === 'max_rounds') {
    return {
      tone: 'error',
      culprit: 'llm',
      title: VERDICT_COPY.maxRounds.title,
      detail: VERDICT_COPY.maxRounds.detail,
      evidence: story.tools.map(tool => `${tool.name}: ${tool.summary}`)
    }
  }

  const correctedGuard = scheduleGuard ?? claimsGuard
  if (correctedGuard) {
    return {
      tone: 'warning',
      culprit: 'llm',
      title: VERDICT_COPY.guardRetryOk.title,
      detail: VERDICT_COPY.guardRetryOk.detail,
      evidence: correctedGuard.detected
    }
  }

  if (failedTool) {
    return {
      tone: 'error',
      culprit: 'tool',
      title: VERDICT_COPY.answeredToolError.title,
      detail: `${failedTool.name}: ${failedTool.error ?? failedTool.summary}`,
      evidence: []
    }
  }

  if (warningTool) {
    return {
      tone: 'warning',
      culprit: 'tool',
      title: VERDICT_COPY.answeredToolWarning.title,
      detail: `${warningTool.name}: ${warningTool.summary}`,
      evidence: []
    }
  }

  if (story.tools.length === 0) {
    return {
      tone: 'ok',
      culprit: 'none',
      title: VERDICT_COPY.answeredWithoutTools.title,
      detail: VERDICT_COPY.answeredWithoutTools.detail,
      evidence: []
    }
  }

  return {
    tone: 'ok',
    culprit: 'none',
    title: VERDICT_COPY.answeredWithTools.title,
    detail: VERDICT_COPY.answeredWithTools.detail,
    evidence: story.tools.map(tool => `${tool.name}: ${tool.summary}`)
  }
}
