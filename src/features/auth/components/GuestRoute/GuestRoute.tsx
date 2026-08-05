import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'js-cookie'

import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { resolveRoutePath } from '@/utils/resolveRoutePath'
import { COOKIE_NAME } from '@/config'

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
  const token = Cookies.get(COOKIE_NAME)
  const { isAuthenticated } = useAuthStore()

  // Resolve redirect path from ID or use default
  const authenticatedRedirect = redirectToId
    ? resolveRoutePath(redirectToId)
    : redirectTo || '/dashboard'

  // If user is authenticated, redirect them away from guest-only routes
  if (token && isAuthenticated) {
    return <Navigate to={authenticatedRedirect} replace />
  }

  // Render children if provided, otherwise render Outlet for nested routes
  return children ? <>{children}</> : <Outlet />
}
