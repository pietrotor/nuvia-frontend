import { describe, expect, it } from 'vitest'

import type { IAgentTraceDetail, TAgentTraceStep } from '../../types'
import { buildTraceStory } from './index'

const steps: TAgentTraceStep[] = [
  {
    type: 'llm_request',
    round: 1,
    phase: 'initial',
    toolChoice: 'auto',
    messages: []
  },
  {
    type: 'llm_response',
    round: 1,
    phase: 'initial',
    content: null,
    toolCalls: [
      { id: 'call-1', name: 'find_availability', arguments: '{}' }
    ],
    latencyMs: 300
  },
  {
    type: 'tool_call',
    round: 1,
    name: 'find_availability',
    arguments: '{}',
    status: 'success',
    summary: 'Hay 2 horarios',
    latencyMs: 90,
    offerableTimes: ['15:00', '16:00']
  },
  {
    type: 'llm_request',
    round: 2,
    phase: 'initial',
    toolChoice: 'none',
    messages: []
  },
  {
    type: 'llm_response',
    round: 2,
    phase: 'initial',
    content: 'Tengo 15:00 y 16:00',
    toolCalls: [],
    latencyMs: 250
  },
  {
    type: 'guard',
    guard: 'offered_times',
    detected: ['18:00'],
    action: 'retry'
  },
  { type: 'outcome', text: 'Tengo 15:00 y 16:00', reason: 'answered' }
]

const trace: IAgentTraceDetail = {
  id: 'trace-1',
  conversationId: 'conversation-1',
  triggerProviderMessageId: 'wamid.1',
  inboundText: 'hola',
  finalText: 'Tengo 15:00 y 16:00',
  promptFingerprint: null,
  outcome: 'answered',
  rounds: 2,
  toolCalls: 1,
  errorCount: 0,
  durationMs: 900,
  startedAt: '2026-08-15T12:00:00.000Z',
  staticPrompt: null,
  volatilePrompt: null,
  steps
}

describe('buildTraceStory', () => {
  it('groups every step under the LLM call that caused it', () => {
    const story = buildTraceStory(trace)

    expect(story.rounds).toHaveLength(2)
    expect(story.rounds[0].tools.map(tool => tool.name)).toEqual([
      'find_availability'
    ])
    expect(story.rounds[1].guards).toHaveLength(1)
  })

  it('collects the times the tools allowed the bot to offer', () => {
    expect(buildTraceStory(trace).offerableTimes).toEqual(['15:00', '16:00'])
  })

  it('keeps the outcome apart from the rounds', () => {
    expect(buildTraceStory(trace).outcomeStep?.reason).toBe('answered')
  })
})
