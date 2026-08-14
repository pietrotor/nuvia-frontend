import { AppRoutesEnum } from '../constants/routes'

const ROUTE_PATHS: Record<AppRoutesEnum, string> = {
  [AppRoutesEnum.LOGIN]: '/login',
  [AppRoutesEnum.UNAUTHORIZED]: '/unauthorized',
  [AppRoutesEnum.AGENDA]: '/app',
  [AppRoutesEnum.CONVERSATIONS]: '/app/conversations',
  [AppRoutesEnum.CLIENTS]: '/app/clients',
  [AppRoutesEnum.CLIENT_DETAIL]: '/app/clients/:clientId',
  [AppRoutesEnum.SERVICES]: '/app/services',
  [AppRoutesEnum.PROFESSIONALS]: '/app/professionals',
  [AppRoutesEnum.PROFESSIONAL_DETAIL]: '/app/professionals/:professionalId',
  [AppRoutesEnum.BRANCHES]: '/app/branches',
  [AppRoutesEnum.BRANCH_NEW]: '/app/branches/new',
  [AppRoutesEnum.BRANCH_DETAIL]: '/app/branches/:branchId',
  [AppRoutesEnum.USERS]: '/app/users',
  [AppRoutesEnum.BUSINESS_CONFIG]: '/app/settings',
  [AppRoutesEnum.WHATSAPP_SESSION]: '/app/settings/whatsapp'
}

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
