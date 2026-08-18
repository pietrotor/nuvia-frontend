import type {
  IAgentTraceMessage,
  IAgentTraceSummary
} from '../../../types'

export interface IConversationThreadProps {
  messages: IAgentTraceMessage[]
  traces: IAgentTraceSummary[]
  selectedTraceId: string | null
  onSelectTrace: (traceId: string) => void
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  empty: boolean
}
