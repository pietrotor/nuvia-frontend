import { UIMatch, useMatches } from 'react-router-dom'

import { HandleRoute } from '@/routes/types'

import type { ISidebarConfig, ISidebarGroup, ISidebarRoute } from './types'

export const useSidebarConfig = (config: ISidebarConfig): ISidebarConfig => {
  const matches = useMatches() as UIMatch<unknown, HandleRoute>[]

  const markActiveRoutes = (routes: ISidebarRoute[]): ISidebarRoute[] => {
    if (!Array.isArray(routes)) return []

    return routes.map(route => {
      const isActive = matches.some(match => Boolean(match.id) && match.id === route.id)

      if (route.items) {
        return { ...route, isActive, items: markActiveRoutes(route.items) }
      }

      return { ...route, isActive }
    })
  }

  if (!config?.groups) {
    return { groups: [] }
  }

  return {
    ...config,
    groups: config.groups.map((group: ISidebarGroup) => ({
      ...group,
      routes: markActiveRoutes(group.routes)
    }))
  }
}

export type { ISidebarConfig, ISidebarGroup, ISidebarRoute } from './types'
