import { AppRoutesEnum } from '../constants/routes'

const ROUTE_PATHS: Record<AppRoutesEnum, string> = {
  [AppRoutesEnum.LOGIN]: '/login',
  [AppRoutesEnum.UNAUTHORIZED]: '/unauthorized',
  [AppRoutesEnum.AGENDA]: '/app',
  [AppRoutesEnum.CONVERSATIONS]: '/app/conversations',
  [AppRoutesEnum.CLIENTS]: '/app/clients',
  [AppRoutesEnum.SERVICES]: '/app/services',
  [AppRoutesEnum.PROFESSIONALS]: '/app/professionals',
  [AppRoutesEnum.USERS]: '/app/users',
  [AppRoutesEnum.BUSINESS_CONFIG]: '/app/settings',
  [AppRoutesEnum.WHATSAPP_SESSION]: '/app/settings/whatsapp'
}

export const resolveRoutePath = (routeId: AppRoutesEnum): string =>
  ROUTE_PATHS[routeId] || '/'
