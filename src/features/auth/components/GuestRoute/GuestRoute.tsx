import { Navigate, Outlet } from 'react-router-dom'

import { AppPageLoader } from '@/components/AppPageLoader'
import { useSessionUser } from '@/features/auth/hooks'
import { resolveRoutePath } from '@/utils/resolveRoutePath'

import type { IGuestRouteProps } from './types'

/**
 * GuestRoute - Protects routes that should only be accessible to non-authenticated users
 * Redirects authenticated users to a specified route (typically dashboard/home)
 * Useful for login, register, forgot-password pages
 */
export const GuestRoute = ({
  children,
  redirectTo,
  redirectToId
}: IGuestRouteProps) => {
  const { verdict } = useSessionUser()

  // Resolve redirect path from ID or use default
  const authenticatedRedirect = redirectToId
    ? resolveRoutePath(redirectToId)
    : redirectTo || '/dashboard'

  // A reload empties the store but not the cookie, so the session has to be resolved before
  // the form is shown — otherwise a valid session lands on a login it does not need.
  if (verdict === 'resolving') {
    return <AppPageLoader />
  }

  // Only a session the API vouched for sends anyone away. A token it refused, or one it could
  // not be asked about, leaves the form where it is: this is the last screen that still works
  // when everything else is broken, and bouncing off it would leave nowhere to go.
  if (verdict === 'authenticated') {
    return <Navigate to={authenticatedRedirect} replace />
  }

  // Render children if provided, otherwise render Outlet for nested routes
  return children ? <>{children}</> : <Outlet />
}
