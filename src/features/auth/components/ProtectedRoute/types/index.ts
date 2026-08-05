import { ReactNode } from 'react'

import { UserRoleEnum } from '@/features/auth/types'
import { AppRoutesEnum } from '@/utils'

export interface IProtectedRouteProps {
  children?: ReactNode
  allowedRoles?: UserRoleEnum[]
  redirectTo?: string
  redirectToId?: AppRoutesEnum
  unauthorizedRedirectTo?: string
  unauthorizedRedirectToId?: AppRoutesEnum
}
