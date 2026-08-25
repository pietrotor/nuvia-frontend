export type TAgentTraceOutcome =
  | 'answered'
  | 'max_rounds'
  | 'handoff_claims'
  | 'handoff_schedule'
  | 'handoff_incomplete'
  | 'failed'
  | 'skipped_paused'
  | 'skipped_quota'
  | 'skipped_superseded'
  | 'skipped_non_text'
  | 'short_circuit_greeting'

export type TTracedToolStatus = 'success' | 'warning' | 'error'

export type TAgentTracePhase = 'initial' | 'claim_retry' | 'schedule_retry'

export interface IAgentTraceClient {
  id: string
  name: string
  phoneE164: string
}

export interface IAgentTracedConversation {
  conversation: {
    id: string
    clientPhoneE164: string
    botPaused: boolean
    botPausedAt: string | null
    handoffReason: string | null
    needsAttention: boolean
    attentionState: string
    lastActivityAt: string
    client: IAgentTraceClient | null
  }
  turns: number
  errorTurns: number
}

export interface IAgentTraceMessage {
  id: string
  providerMessageId: string
  inReplyToProviderMessageId: string | null
  quotedKind?: string | null
  quotedContent?: string | null
  direction: 'inbound' | 'outbound'
  kind: string
  content: string | null
  occurredAt: string
}

export interface IAgentTraceSummary {
  id: string
  conversationId: string
  triggerProviderMessageId: string
  inboundText: string | null
  finalText: string | null
  promptFingerprint: string | null
  outcome: TAgentTraceOutcome
  rounds: number
  toolCalls: number
  errorCount: number
  durationMs: number
  startedAt: string
}

export interface ITracedLlmToolCall {
  id: string
  name: string
  arguments: string
}

export interface ITracedLlmMessage {
  role: 'system' | 'user' | 'assistant' | 'tool'
  content: string
  name?: string
  toolCallId?: string
  toolCalls?: ITracedLlmToolCall[]
  truncated?: boolean
}

export interface ILlmRequestStep {
  type: 'llm_request'
  round: number
  phase: TAgentTracePhase
  toolChoice: string
  messages: ITracedLlmMessage[]
}

export interface ILlmResponseStep {
  type: 'llm_response'
  round: number
  phase: TAgentTracePhase
  content: string | null
  toolCalls: ITracedLlmToolCall[]
  latencyMs: number
  model?: string
  usage?: {
    promptTokens?: number
    completionTokens?: number
    totalTokens?: number
  }
  truncated?: boolean
}

export interface IToolCallStep {
  type: 'tool_call'
  round: number
  name: string
  arguments: string
  status: TTracedToolStatus
  summary: string
  data?: unknown
  nextActions?: string[]
  offerableTimes?: string[]
  followUp?: { kind: string; appointmentId?: string }
  latencyMs: number
  error?: string
  truncated?: boolean
}

export interface IGuardStep {
  type: 'guard'
  guard: 'claims' | 'offered_times' | 'incomplete_answer'
  detected: string[]
  action: 'retry' | 'handoff'
}

export interface IOutcomeStep {
  type: 'outcome'
  text: string
  reason: TAgentTraceOutcome
}

export type TAgentTraceStep =
  | ILlmRequestStep
  | ILlmResponseStep
  | IToolCallStep
  | IGuardStep
  | IOutcomeStep

export interface IAgentTraceDetail extends IAgentTraceSummary {
  staticPrompt: string | null
  volatilePrompt: string | null
  steps: TAgentTraceStep[]
}

export interface IConversationTraceThread {
  messages: IAgentTraceMessage[]
  traces: IAgentTraceSummary[]
}

export interface ITenantOption {
  id: string
  name: string
  status: string
  timezone: string
  countryCode: string
}

/** Quién quedó señalado como responsable de lo que salió mal en el turno. */
export type TTraceCulprit = 'none' | 'llm' | 'tool' | 'system'

export type TTraceTone = 'ok' | 'warning' | 'error'

export interface ITraceVerdict {
  tone: TTraceTone
  culprit: TTraceCulprit
  title: string
  detail: string
  evidence: string[]
}

/** Una ronda del loop: lo que el LLM decidió y las tools que se ejecutaron por esa decisión. */
export interface ITraceRound {
  key: string
  round: number
  phase: TAgentTracePhase
  request?: ILlmRequestStep
  response?: ILlmResponseStep
  tools: IToolCallStep[]
  guards: IGuardStep[]
}

export interface ITraceStory {
  rounds: ITraceRound[]
  tools: IToolCallStep[]
  guards: IGuardStep[]
  offerableTimes: string[]
  outcomeStep?: IOutcomeStep
}
