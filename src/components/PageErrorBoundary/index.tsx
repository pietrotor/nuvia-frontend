import { useLocation } from 'react-router-dom'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ErrorState } from '@/components/ErrorState'

import type { IPageErrorBoundaryProps } from './types'

/**
 * The boundary that wraps the routed page, from inside the shell. A screen that crashes
 * takes down only itself: the sidebar keeps navigating, "Reintentar" remounts just the
 * page, and moving to another route clears the error on its own.
 */
export const PageErrorBoundary = ({ children }: IPageErrorBoundaryProps) => {
  const location = useLocation()

  return (
    <ErrorBoundary
      resetKey={location.key}
      fallback={({ error, reset }) => (
        <ErrorState error={error} onRetry={reset} />
      )}
    >
      {children}
    </ErrorBoundary>
  )
}
