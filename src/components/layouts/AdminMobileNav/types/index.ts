import type { ISidebarAction } from 'design-system-eduno'

import type { ISidebarGroup } from '@/hooks/useSidebarConfig'

export interface IAdminMobileNavProps {
  groups: ISidebarGroup[]
  actions: ISidebarAction[]
  avatar: {
    fallback: string
    name?: string
    email?: string
  }
}
