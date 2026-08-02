import { ReactNode } from 'react'

import { AdminRoutesEnum } from '@/utils'

export interface IGuestRouteProps {
  children?: ReactNode
  redirectTo?: string
  redirectToId?: AdminRoutesEnum
}
