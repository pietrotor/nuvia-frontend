import { toast } from 'sonner'
import { useLoginUser } from '../../services'
import { useCallback } from 'react'
import { ILoginParams } from './types'

export const useAuth = () => {
  const loginService = useLoginUser({
    config: {
      onError: error => {
        toast.error(
          (error.response?.data as any)?.message || 'Error al iniciar sesión'
        )
      }
    }
  })

  const onLogin = useCallback(
    ({ data, config }: ILoginParams) => {
      loginService
        .mutateAsync({
          email: data.email,
          password: data.password
        })
        .then(data => config?.onSuccess?.(data))
        .catch(error => config?.onError?.(error))
    },
    [loginService]
  )

  return {
    login: {
      onLogin,
      isLoading: loginService.isPending
    }
  }
}
