import { isAxiosError } from 'axios'

const UNAUTHORIZED = 401
const FORBIDDEN = 403

/**
 * Tells a session the API refused apart from a request that never got an answer. Only the
 * first one proves the token is worthless: a timeout, a CORS wall or a backend that was
 * restarting says nothing about it, and throwing the cookie away there logs the counter out
 * over a hiccup.
 *
 * @param error whatever the query failed with, which is not always an `AxiosError`
 */
export const isAuthRejection = (error: unknown): boolean => {
  if (!isAxiosError(error)) return false

  const status = error.response?.status

  return status === UNAUTHORIZED || status === FORBIDDEN
}
