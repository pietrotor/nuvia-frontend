import { ReactNode } from 'react'

import { AppRoutesEnum } from '@/utils'

export interface IGuestRouteProps {
  children?: ReactNode
  redirectTo?: string
  redirectToId?: AppRoutesEnum
}
