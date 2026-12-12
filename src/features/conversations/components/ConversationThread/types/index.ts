import type { IMessageDayGroup } from '../../../utils/groupMessagesByDay'

export interface IConversationThreadProps {
  /** Resets the scroll position when the open conversation changes. */
  conversationId: string
  groups: IMessageDayGroup[]
  timeZone: string
  isLoading: boolean
  isError: boolean
  canLoadOlder: boolean
  isLoadingOlder: boolean
  onRetry: () => void
  onLoadOlder: () => void
}
