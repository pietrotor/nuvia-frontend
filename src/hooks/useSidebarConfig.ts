import { HandleRoute } from '@/routes/types'
import { UIMatch, useMatches } from 'react-router-dom'

interface ISidebarRoute {
  id?: string
  title: string
  icon?: React.ReactNode
  isActive?: boolean
  onClick?: () => void
  items?: ISidebarRoute[]
}

interface ISidebarGroup {
  title: string
  icon?: React.ReactNode
  routes: ISidebarRoute[]
}

interface ISidebarConfig {
  groups: ISidebarGroup[]
}

export const useSidebarConfig = (config: ISidebarConfig): ISidebarConfig => {
  const matches = useMatches() as UIMatch<unknown, HandleRoute>[]

  const updateIsActive = (routes: ISidebarRoute[]): ISidebarRoute[] => {
    if (!routes || !Array.isArray(routes)) return []

    return routes.map(route => {
      const isActive = matches
        .filter(({ id }) => Boolean(id))
        .some(({ id }) => id === route.id)
      if (route.items) {
        return {
          ...route,
          isActive,
          items: updateIsActive(route.items)
        }
      }
      return { ...route, isActive }
    })
  }

  if (!config || !config.groups) {
    return { groups: [] }
  }

  return {
    ...config,
    groups: config.groups.map((group: ISidebarGroup) => ({
      ...group,
      routes: updateIsActive(group.routes)
    }))
  }
}
