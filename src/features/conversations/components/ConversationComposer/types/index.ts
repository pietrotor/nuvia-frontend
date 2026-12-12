export interface IConversationComposerProps {
  /** Resets the draft when the open conversation changes. */
  conversationId: string
  isAiActive: boolean
  isSending: boolean
  /** Resolves true when the message went out, which is when the draft is cleared. */
  onSend: (text: string) => Promise<boolean>
}
