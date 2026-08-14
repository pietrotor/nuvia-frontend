import { Component } from 'react'
import type { ErrorInfo } from 'react'

import type { IErrorBoundaryProps, IErrorBoundaryState } from './types'

const CLEAN_STATE: IErrorBoundaryState = { error: null, hasError: false }

/**
 * Contains a render crash inside the subtree that threw, so the rest of the panel keeps
 * working. Deliberately generic: what the fallback looks like — and what resets it — is
 * the caller's decision.
 *
 * Only render errors reach here. Rejected promises, event handlers and query failures do
 * not: those keep using notifications and in-view retry.
 */
export class ErrorBoundary extends Component<
  IErrorBoundaryProps,
  IErrorBoundaryState
> {
  state: IErrorBoundaryState = CLEAN_STATE

  static getDerivedStateFromError(error: unknown): IErrorBoundaryState {
    return { error, hasError: true }
  }

  componentDidCatch(error: unknown, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo)
  }

  componentDidUpdate(previousProps: IErrorBoundaryProps) {
    if (this.state.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.reset()
    }
  }

  reset = () => {
    this.setState(CLEAN_STATE)
  }

  render() {
    const { children, fallback } = this.props
    const { error, hasError } = this.state

    if (!hasError) return children

    return fallback({ error, reset: this.reset })
  }
}
