import { UIMatch, useMatches } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/store'
import { HandleRoute } from '@/routes/types'

import type { ISidebarConfig, ISidebarGroup, ISidebarRoute } from './types'

export const useSidebarConfig = (config: ISidebarConfig): ISidebarConfig => {
  const matches = useMatches() as UIMatch<unknown, HandleRoute>[]
  const { hasRole } = useAuthStore()

  const markActiveRoutes = (routes: ISidebarRoute[]): ISidebarRoute[] => {
    if (!Array.isArray(routes)) return []

    return routes
      .filter(route => {
        if (!route.allowedRoles || route.allowedRoles.length === 0) return true
        return hasRole(route.allowedRoles)
      })
      .map(route => {
        const isActive =
          Boolean(route.id) &&
          matches.some(
            match =>
              match.id === route.id || match.handle?.sidebarId === route.id
          )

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
    groups: config.groups
      .map((group: ISidebarGroup) => ({
        ...group,
        routes: markActiveRoutes(group.routes)
      }))
      .filter(group => group.routes.length > 0)
  }
}

export type { ISidebarConfig, ISidebarGroup, ISidebarRoute } from './types'
