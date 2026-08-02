import { create } from 'zustand'
import type { IUser } from '../../types'

interface IAuthStore {
  user: IUser | null
  isAuthenticated: boolean
  setUser: (user: IUser | null) => void
  clearUser: () => void
  hasRole: (role: string | string[]) => boolean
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
    if (!user || !user.roles) return false

    const rolesToCheck = Array.isArray(role) ? role : [role]
    return rolesToCheck.some(r => user.roles.includes(r as any))
  }
}))
