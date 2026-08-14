import type { ReactNode } from 'react'

import type { UserRoleEnum } from '@/features/auth/types'

// Shape accepted by the design system Sidebar, plus `id` to match the active route.
export interface ISidebarRoute {
  id?: string
  title: string
  icon?: ReactNode
  isActive: boolean
  onClick: () => void
  items?: ISidebarRoute[]
  /** When set, the entry is hidden for users who do not carry any of these roles. */
  allowedRoles?: UserRoleEnum[]
}

export interface ISidebarGroup {
  title: string
  icon: ReactNode
  routes: ISidebarRoute[]
}

export interface ISidebarConfig {
  groups: ISidebarGroup[]
}
