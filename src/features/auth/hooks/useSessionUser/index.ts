import { useCallback, useEffect } from 'react'
import Cookies from 'js-cookie'

import { COOKIE_NAME } from '@/config'
import { useCurrentUser } from '@/features/auth/services'
import { useAuthStore } from '@/features/auth/store'
import { isAuthRejection, toSessionVerdict } from '@/features/auth/utils'

import type { ISessionUser } from './types'

/** A backend that was restarting is worth waiting out; a refused token is not. */
const TRANSIENT_RETRIES = 2

/**
 * The single answer to "who is logged in", for every guard that has to decide it.
 *
 * The cookie survives a reload and the store does not, so on a cold start the token is all
 * there is and it has to be traded for the user at `/auth/me`. Both guards read that from
 * here on purpose: when each one sniffed the cookie on its own they could disagree, and two
 * guards that disagree about the same session bounce the owner between them.
 */
export const useSessionUser = (): ISessionUser => {
  const token = Cookies.get(COOKIE_NAME)
  const storedUser = useAuthStore(state => state.user)
  const setUser = useAuthStore(state => state.setUser)

  const needsUser = !!token && !storedUser

  const {
    data: fetchedUser,
    isFetching,
    error,
    refetch
  } = useCurrentUser({
    config: {
      enabled: needsUser,
      retry: (failureCount, requestError) =>
        !isAuthRejection(requestError) && failureCount < TRANSIENT_RETRIES
    }
  })

  /*
   * The cache outlives the session that filled it: it is module scoped and leaving the panel
   * is a client navigation, not a reload. So a `/auth/me` that failed before the password was
   * typed again is still sitting under this key, and reading it would throw away the token
   * that just arrived. Once the store has the user there is nothing left to ask, and while the
   * call is in flight the old answer is not one.
   */
  const failure = needsUser && !isFetching ? error : null
  const isRejected = isAuthRejection(failure)
  const user = storedUser ?? (needsUser ? (fetchedUser ?? null) : null)

  const verdict = toSessionVerdict({
    hasToken: !!token,
    hasUser: !!user,
    isResolving: needsUser && isFetching,
    isRejected,
    hasError: !!failure && !isRejected
  })

  useEffect(() => {
    if (fetchedUser) {
      setUser(fetchedUser)
    }
  }, [fetchedUser, setUser])

  // Only a token the API itself refused is worth dropping.
  useEffect(() => {
    if (isRejected && token) {
      Cookies.remove(COOKIE_NAME)
    }
  }, [isRejected, token])

  const retry = useCallback(() => {
    void refetch()
  }, [refetch])

  return {
    verdict,
    user: verdict === 'authenticated' ? user : null,
    error: verdict === 'unreachable' ? failure : null,
    retry
  }
}
