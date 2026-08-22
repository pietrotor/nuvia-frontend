import type { ISidebarGroup } from '@/hooks/useSidebarConfig'

export interface IAdminMobileNavProps {
  groups: ISidebarGroup[]
  avatar: {
    fallback: string
    name?: string
    email?: string
  }
}
