import type {
  IAgentTraceDetail,
  IGuardStep,
  IOutcomeStep,
  IToolCallStep,
  ITraceRound,
  ITraceStory
} from '../../types'

/**
 * Folds the flat step list into the shape a human reads it: one block per LLM call,
 * with the tools that call triggered and the guards that reacted to it. Retries repeat
 * round numbers, so the phase is part of the key.
 */
export const buildTraceStory = (trace: IAgentTraceDetail): ITraceStory => {
  const rounds: ITraceRound[] = []
  const tools: IToolCallStep[] = []
  const guards: IGuardStep[] = []
  const offerableTimes = new Set<string>()
  let outcomeStep: IOutcomeStep | undefined
  let current: ITraceRound | undefined

  const openRound = (round: number, phase: ITraceRound['phase']) => {
    const created: ITraceRound = {
      key: `${phase}-${round}-${rounds.length}`,
      round,
      phase,
      tools: [],
      guards: []
    }
    rounds.push(created)
    current = created
    return created
  }

  for (const step of trace.steps) {
    switch (step.type) {
      case 'llm_request':
        openRound(step.round, step.phase).request = step
        break

      case 'llm_response': {
        const target =
          current && current.response === undefined
            ? current
            : openRound(step.round, step.phase)
        target.response = step
        break
      }

      case 'tool_call': {
        const target = current ?? openRound(step.round, 'initial')
        target.tools.push(step)
        tools.push(step)
        for (const time of step.offerableTimes ?? []) offerableTimes.add(time)
        break
      }

      case 'guard': {
        const target = current ?? openRound(0, 'initial')
        target.guards.push(step)
        guards.push(step)
        break
      }

      case 'outcome':
        outcomeStep = step
        break
    }
  }

  return {
    rounds,
    tools,
    guards,
    offerableTimes: [...offerableTimes],
    outcomeStep
  }
}
