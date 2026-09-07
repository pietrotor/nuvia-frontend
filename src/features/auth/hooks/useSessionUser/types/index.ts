import type { IUser, TSessionVerdict } from '@/features/auth/types'

export interface ISessionUser {
  verdict: TSessionVerdict
  /** Only ever set when the verdict is `authenticated`. */
  user: IUser | null
  /** Only ever set when the verdict is `unreachable`. */
  error: unknown
  retry: () => void
}
