import { AdminRoutesEnum } from '../constants/routes'

/**
 * Resuelve el path de una ruta a partir de su ID
 */
export const resolveRoutePath = (routeId: AdminRoutesEnum): string => {
  const routeMap: Record<AdminRoutesEnum, string> = {
    [AdminRoutesEnum.HOME]: '/app',
    [AdminRoutesEnum.ADMIN]: '/app/admin',
    [AdminRoutesEnum.STUDENTS]: '/app/students',
    [AdminRoutesEnum.CREATE_STUDENT]: '/app/students/create',
    [AdminRoutesEnum.USERS]: '/app/users',
    [AdminRoutesEnum.CREATE_USERS]: '/app/users/create',
    [AdminRoutesEnum.LOGIN]: '/login'
  }

  return routeMap[routeId] || '/'
}
