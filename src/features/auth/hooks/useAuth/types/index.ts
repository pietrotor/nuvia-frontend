import { ILoginRequest, ILoginResponse } from '@/features/auth/types'
import { IServiceConfig } from '@/types/services-config'

export interface ILoginParams {
  data: ILoginRequest
  config?: IServiceConfig<ILoginResponse>
}
