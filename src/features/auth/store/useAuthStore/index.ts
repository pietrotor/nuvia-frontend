import { create } from 'zustand'
import type { IUser, UserRoleEnum } from '../../types'

/*
 * Only who is logged in, never whether the session is good. The store is memory, so it is
 * empty after every reload while the cookie is not, and a flag kept here would answer "no"
 * for a session that is perfectly alive. That question belongs to `useSessionUser`, which
 * can ask the API.
 */
interface IAuthStore {
  user: IUser | null
  setUser: (user: IUser | null) => void
  clearUser: () => void
  hasRole: (role: UserRoleEnum | UserRoleEnum[]) => boolean
}

export const useAuthStore = create<IAuthStore>()((set, get) => ({
  user: null,

  setUser: user => set({ user }),

  clearUser: () => set({ user: null }),

  hasRole: role => {
    const { user } = get()
    if (!user) return false

    const rolesToCheck = Array.isArray(role) ? role : [role]
    return rolesToCheck.includes(user.role)
  }
}))
