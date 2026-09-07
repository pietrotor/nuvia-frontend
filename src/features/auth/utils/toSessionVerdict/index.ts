import type { ISessionSignals, TSessionVerdict } from '@/features/auth/types'

/**
 * The one reading of a session every guard obeys, so none of them can disagree with another.
 *
 * The property that matters is that `authenticated` and `anonymous` are mutually exclusive:
 * the login sends people away only on the first, the panel sends them back only on the
 * second, and a single verdict means no session can ever satisfy both and bounce the owner
 * between the two screens.
 *
 * A token the API refused overrules everything, because nothing else can be trusted once it
 * is gone. After that a user already in hand wins over a refetch happening behind it, so a
 * background check never blanks a working panel.
 */
export const toSessionVerdict = ({
  hasToken,
  hasUser,
  isResolving,
  isRejected,
  hasError
}: ISessionSignals): TSessionVerdict => {
  if (!hasToken || isRejected) return 'anonymous'
  if (hasUser) return 'authenticated'
  if (isResolving) return 'resolving'
  if (hasError) return 'unreachable'

  return 'anonymous'
}
