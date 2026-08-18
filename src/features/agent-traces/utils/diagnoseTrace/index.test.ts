import { describe, expect, it } from 'vitest'

import type {
  IAgentTraceDetail,
  TAgentTraceOutcome,
  TAgentTraceStep
} from '../../types'
import { buildTraceStory } from '../buildTraceStory'
import { diagnoseTrace } from './index'

const trace = (
  outcome: TAgentTraceOutcome,
  steps: TAgentTraceStep[]
): IAgentTraceDetail => ({
  id: 'trace-1',
  conversationId: 'conversation-1',
  triggerProviderMessageId: 'wamid.1',
  inboundText: '¿Tenés hora mañana?',
  finalText: 'Te puedo dar mañana 15:00.',
  promptFingerprint: 'abc123',
  outcome,
  rounds: 2,
  toolCalls: steps.filter(step => step.type === 'tool_call').length,
  errorCount: steps.filter(
    step => step.type === 'tool_call' && step.status === 'error'
  ).length,
  durationMs: 1200,
  startedAt: '2026-08-15T12:00:00.000Z',
  staticPrompt: null,
  volatilePrompt: null,
  steps
})

const findAvailability = (
  status: 'success' | 'warning' | 'error',
  extra: Partial<Extract<TAgentTraceStep, { type: 'tool_call' }>> = {}
): TAgentTraceStep => ({
  type: 'tool_call',
  round: 1,
  name: 'find_availability',
  arguments: '{"serviceId":"svc-1"}',
  status,
  summary: 'Hay 3 horarios libres',
  latencyMs: 120,
  offerableTimes: ['15:00'],
  ...extra
})

describe('diagnoseTrace', () => {
  it('blames the model when it offered times no tool returned', () => {
    const detail = trace('handoff_schedule', [
      findAvailability('success'),
      {
        type: 'guard',
        guard: 'offered_times',
        detected: ['18:30'],
        action: 'handoff'
      }
    ])

    const verdict = diagnoseTrace(detail, buildTraceStory(detail))

    expect(verdict.culprit).toBe('llm')
    expect(verdict.tone).toBe('error')
    expect(verdict.evidence).toEqual(['18:30'])
  })

  it('blames the tool when the answer went out with a failed call', () => {
    const detail = trace('answered', [
      findAvailability('error', {
        error: 'timeout al consultar la agenda',
        offerableTimes: undefined
      })
    ])

    const verdict = diagnoseTrace(detail, buildTraceStory(detail))

    expect(verdict.culprit).toBe('tool')
    expect(verdict.detail).toContain('timeout al consultar la agenda')
  })

  it('flags a guard that corrected the model without handing off', () => {
    const detail = trace('answered', [
      findAvailability('success'),
      {
        type: 'guard',
        guard: 'claims',
        detected: ['descuento del 20%'],
        action: 'retry'
      }
    ])

    const verdict = diagnoseTrace(detail, buildTraceStory(detail))

    expect(verdict.tone).toBe('warning')
    expect(verdict.culprit).toBe('llm')
  })

  it('says out loud when the answer never touched a tool', () => {
    const detail = trace('answered', [])

    const verdict = diagnoseTrace(detail, buildTraceStory(detail))

    expect(verdict.tone).toBe('ok')
    expect(verdict.title).toContain('sin consultar')
  })

  it('explains a skipped turn with its own reason', () => {
    const detail = trace('skipped_paused', [])

    const verdict = diagnoseTrace(detail, buildTraceStory(detail))

    expect(verdict.culprit).toBe('none')
    expect(verdict.detail).toContain('pausada')
  })
})
