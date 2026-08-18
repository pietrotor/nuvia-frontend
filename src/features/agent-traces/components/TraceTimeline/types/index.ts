import type { IAgentTraceDetail } from '../../../types'

export interface ITraceTimelineProps {
  trace?: IAgentTraceDetail
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}
