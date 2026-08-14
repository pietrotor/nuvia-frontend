import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

import { ErrorState } from '@/components/ErrorState'

import type { IRouteErrorElementProps } from './types'

/**
 * The router's net for what a React boundary never sees: a page whose chunk failed to
 * download after a deploy, and crashes in the shell above the page. Nothing here can be
 * remounted in place, so the only honest way out is a fresh load.
 *
 * Imported eagerly on purpose — a fallback that lives in a chunk cannot report that
 * chunks are failing.
 */
export const RouteErrorElement = ({ variant }: IRouteErrorElementProps) => {
  const error = useRouteError()
  const normalizedError = isRouteErrorResponse(error)
    ? new Error(`${error.status} ${error.statusText}`)
    : error

  return <ErrorState error={normalizedError} variant={variant} />
}
