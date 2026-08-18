import { AppRoutesEnum } from '../constants/routes'
import { ROUTE_PATHS } from './constants'

export const resolveRoutePath = (
  routeId: AppRoutesEnum,
  params?: Record<string, string>
): string => {
  let path = ROUTE_PATHS[routeId] || '/'

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      path = path.replace(`:${key}`, value)
    }
  }

  return path
}
