import { useQueryClient } from '@tanstack/react-query'
import Cookies from 'js-cookie'
import { useCallback } from 'react'

import { COOKIE_NAME } from '@/config'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils'

import { useAuthStore } from '../../store'

/**
 * Ends the session on this device. The token is stateless, so there is nothing to tell the
 * API: dropping the cookie, the stored user and every cached query is the whole logout.
 */
export const useLogout = () => {
  const clearUser = useAuthStore(state => state.clearUser)
  const queryClient = useQueryClient()

  return useCallback(() => {
    // The cookie goes first: the login guard bounces any request that still carries one.
    Cookies.remove(COOKIE_NAME)
    clearUser()
    // The cache is cleared once the panel is gone, or its mounted queries would refetch
    // without a token on the way out.
    void routerManager
      .to({ name: AppRoutesEnum.LOGIN, replace: true })
      .then(() => queryClient.removeQueries())
  }, [clearUser, queryClient])
}
