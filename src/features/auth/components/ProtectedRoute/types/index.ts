import { ReactNode } from 'react'

import { UserRolesEnum } from '@/features/auth/types'
import { AdminRoutesEnum } from '@/utils'

export interface IProtectedRouteProps {
  children?: ReactNode
  allowedRoles?: UserRolesEnum[]
  redirectTo?: string
  redirectToId?: AdminRoutesEnum
  unauthorizedRedirectTo?: string
  unauthorizedRedirectToId?: AdminRoutesEnum
}
