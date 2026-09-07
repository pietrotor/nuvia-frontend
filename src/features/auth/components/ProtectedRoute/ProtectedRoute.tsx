import { Navigate, Outlet } from 'react-router-dom'

import { AppPageLoader } from '@/components/AppPageLoader'
import { ErrorState } from '@/components/ErrorState'
import { useSessionUser } from '@/features/auth/hooks'
import { resolveRoutePath } from '@/utils/resolveRoutePath'

import type { IProtectedRouteProps } from './types'

export const ProtectedRoute = ({
  children,
  allowedRoles,
  redirectTo,
  redirectToId,
  unauthorizedRedirectTo,
  unauthorizedRedirectToId
}: IProtectedRouteProps) => {
  const { verdict, user, error, retry } = useSessionUser()

  // Resolve redirect paths from IDs
  const loginRedirect = redirectToId
    ? resolveRoutePath(redirectToId)
    : redirectTo || '/login'

  const unauthorizedRedirect = unauthorizedRedirectToId
    ? resolveRoutePath(unauthorizedRedirectToId)
    : unauthorizedRedirectTo || '/unauthorized'

  if (verdict === 'resolving') {
    return <AppPageLoader />
  }

  // The session is intact and the network is not: sending the counter back to a login that
  // will not fix anything hides the real failure, so offer the retry instead.
  if (verdict === 'unreachable') {
    return <ErrorState variant="screen" error={error} onRetry={retry} />
  }

  if (verdict === 'anonymous' || !user) {
    return <Navigate to={loginRedirect} replace />
  }

  // Check role-based access if roles are specified
  if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
    return <Navigate to={unauthorizedRedirect} replace />
  }

  // Render children if provided, otherwise render Outlet for nested routes
  return children ? <>{children}</> : <Outlet />
}
