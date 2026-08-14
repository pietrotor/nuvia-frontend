export type TErrorStateVariant = 'page' | 'screen'

export interface IErrorStateProps {
  error: unknown
  // 'page' lives inside the panel shell; 'screen' replaces it because the shell itself fell.
  variant?: TErrorStateVariant
  // Absent when the crash cannot be undone by re-rendering (a chunk that never arrived).
  onRetry?: () => void
}
