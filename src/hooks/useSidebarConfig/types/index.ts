import type { ReactNode } from 'react'

// Shape accepted by the design system Sidebar, plus `id` to match the active route.
export interface ISidebarRoute {
  id?: string
  title: string
  icon?: ReactNode
  isActive: boolean
  onClick: () => void
  items?: ISidebarRoute[]
}

export interface ISidebarGroup {
  title: string
  icon: ReactNode
  routes: ISidebarRoute[]
}

export interface ISidebarConfig {
  groups: ISidebarGroup[]
}
