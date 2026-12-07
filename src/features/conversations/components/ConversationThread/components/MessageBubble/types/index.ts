import type { IConversationMessage } from '../../../../../types'

export interface IMessageBubbleProps {
  message: IConversationMessage
  /** Preview of the message this one answers, already resolved. Null when it does not quote. */
  quotedPreview: string | null
  timeLabel: string
}
