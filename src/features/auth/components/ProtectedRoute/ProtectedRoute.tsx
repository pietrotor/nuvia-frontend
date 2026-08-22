import { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'js-cookie'

import { AppPageLoader } from '@/components/AppPageLoader'
import { COOKIE_NAME } from '@/config'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { useCurrentUser } from '@/features/auth/services'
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
  const token = Cookies.get(COOKIE_NAME)
  const { user, setUser, hasRole } = useAuthStore()

  // Resolve redirect paths from IDs
  const loginRedirect = redirectToId
    ? resolveRoutePath(redirectToId)
    : redirectTo || '/login'

  const unauthorizedRedirect = unauthorizedRedirectToId
    ? resolveRoutePath(unauthorizedRedirectToId)
    : unauthorizedRedirectTo || '/unauthorized'

  // Fetch current user if authenticated but user is not in store
  const {
    data: currentUser,
    isLoading,
    isError
  } = useCurrentUser({
    config: {
      enabled: !!token && !user,
      retry: false
    }
  })

  // Update store when user data is fetched
  useEffect(() => {
    if (currentUser) {
      setUser(currentUser)
    }
  }, [currentUser, setUser])

  // Clean token if user fetch failed
  useEffect(() => {
    if (isError && token) {
      Cookies.remove(COOKIE_NAME)
    }
  }, [isError, token])

  // Check authentication
  if (!token) {
    return <Navigate to={loginRedirect} replace />
  }

  // Show loading while fetching user
  if (isLoading) {
    return <AppPageLoader />
  }

  // The store is filled by the effect above, which only runs after this render,
  // so fall back to the fetched user to avoid bouncing to login on first paint.
  const activeUser = user ?? currentUser

  // Check if user is authenticated
  if (!activeUser || isError) {
    return <Navigate to={loginRedirect} replace />
  }

  // Check role-based access if roles are specified
  if (allowedRoles && allowedRoles.length > 0) {
    const hasRequiredRole = user
      ? hasRole(allowedRoles)
      : allowedRoles.includes(activeUser.role)

    if (!hasRequiredRole) {
      return <Navigate to={unauthorizedRedirect} replace />
    }
  }

  // Render children if provided, otherwise render Outlet for nested routes
  return children ? <>{children}</> : <Outlet />
}
