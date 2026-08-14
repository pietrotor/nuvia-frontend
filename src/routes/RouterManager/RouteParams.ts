import { AppRoutesEnum } from '@/utils'

export type RouteParamsArgs =
  | {
      name: AppRoutesEnum.LOGIN
      params?: Record<string, string>
    }
  | {
      name: AppRoutesEnum.BRANCH_DETAIL
      params: { branchId: string }
    }
  | {
      name: AppRoutesEnum.CLIENT_DETAIL
      params: { clientId: string }
    }
  | {
      name: AppRoutesEnum.PROFESSIONAL_DETAIL
      params: { professionalId: string }
    }
