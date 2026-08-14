import type { ErrorInfo, ReactNode } from 'react'

export interface IErrorFallbackContext {
  error: unknown
  reset: () => void
}

export interface IErrorBoundaryProps {
  children: ReactNode
  fallback: (context: IErrorFallbackContext) => ReactNode
  // Any change clears a caught error: the caller decides what "this is a new attempt" means.
  resetKey?: string
  onError?: (error: unknown, errorInfo: ErrorInfo) => void
}

export interface IErrorBoundaryState {
  error: unknown
  hasError: boolean
}
