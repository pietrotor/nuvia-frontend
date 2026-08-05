import { create } from 'zustand'
import type { IUser, UserRoleEnum } from '../../types'

interface IAuthStore {
  user: IUser | null
  isAuthenticated: boolean
  setUser: (user: IUser | null) => void
  clearUser: () => void
  hasRole: (role: UserRoleEnum | UserRoleEnum[]) => boolean
}

export const useAuthStore = create<IAuthStore>()((set, get) => ({
  user: null,
  isAuthenticated: false,

  setUser: user =>
    set({
      user,
      isAuthenticated: !!user
    }),

  clearUser: () =>
    set({
      user: null,
      isAuthenticated: false
    }),

  hasRole: role => {
    const { user } = get()
    if (!user) return false

    const rolesToCheck = Array.isArray(role) ? role : [role]
    return rolesToCheck.includes(user.role)
  }
}))
