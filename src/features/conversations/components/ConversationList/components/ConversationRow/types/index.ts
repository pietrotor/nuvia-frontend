import type { IConversation } from '../../../../../types'

export interface IConversationRowProps {
  conversation: IConversation
  title: string
  timeLabel: string
  isSelected: boolean
  onSelect: (id: string) => void
}
