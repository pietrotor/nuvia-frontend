export enum ConversationAttentionStateEnum {
  AI_ACTIVE = 'ai_active',
  WAITING_HUMAN = 'waiting_human',
  HUMAN_ATTENDING = 'human_attending'
}

export type TMessageDirection = 'inbound' | 'outbound'

export type TMessageKind = 'text' | 'audio' | 'image' | 'other'

export type TConversationFilter = 'all' | 'attention'

export interface IConversationClient {
  id: string
  name: string | null
  phoneE164: string | null
}

export interface IConversation {
  id: string
  clientPhoneE164: string
  botPaused: boolean
  botPausedAt: string | null
  /** Free text the agent wrote when it escalated. Null when nobody asked for a person. */
  handoffReason: string | null
  needsAttention: boolean
  attentionState: ConversationAttentionStateEnum
  lastActivityAt: string
  client: IConversationClient | null
}

export interface IConversationMessage {
  id: string
  providerMessageId: string
  inReplyToProviderMessageId: string | null
  quotedKind: TMessageKind | null
  quotedContent: string | null
  direction: TMessageDirection
  kind: TMessageKind
  content: string | null
  occurredAt: string
}

export interface IConversationsParams {
  limit: number
  offset: number
}

export interface IConversationMessagesParams {
  conversationId: string
  limit: number
}
