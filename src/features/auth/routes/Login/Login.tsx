import { useForm } from 'react-hook-form'
import { Button, Checkbox, Input, Typography } from 'design-system-eduno'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import type { ILoginForm } from '../../types'
import { useAuth } from '../../hooks'
import Cookies from 'js-cookie'
import { routerManager } from '@/routes'
import { AdminRoutesEnum } from '@/utils'
import { COOKIE_NAME } from '@/config'
import { useAuthStore } from '../../store'

const LOGIN_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070'

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<ILoginForm>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  })

  const {
    login: { isLoading, onLogin }
  } = useAuth()

  const setUser = useAuthStore(state => state.setUser)

  const onSubmit = (data: ILoginForm) => {
    onLogin({
      data,
      config: {
        onSuccess({ token, ...user }) {
          toast.success('Inicio de sesión exitoso')
          Cookies.set(COOKIE_NAME, token)
          setUser(user)
          routerManager.to({
            name: AdminRoutesEnum.HOME
          })
        }
      }
    })
  }

  return (
    <div className="flex min-h-screen w-full bg-gray-100">
      <div className="relative hidden w-1/2 flex-1 overflow-hidden md:block">
        <img
          src={LOGIN_IMAGE}
          alt="Edificio moderno"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <h2 className="text-3xl font-bold">
            La gestión de propiedades, simplificada.
          </h2>
          <p className="mt-3 text-sm text-gray-300">
            Nuestra plataforma te brinda las herramientas que necesitas
            <br />
            para optimizar cada aspecto de tu cartera inmobiliaria.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-1 items-center justify-center px-8 md:w-1/2">
        <div className="w-full max-w-lg rounded-lg bg-white p-8 shadow-lg">
          <Typography variant="h2">Iniciar Sesión</Typography>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            <Input
              label="Correo Electrónico o Usuario"
              type="text"
              placeholder="tu@email.com"
              error={errors.email?.message}
              hasError={!!errors.email}
              {...register('email', {
                required: 'El correo es requerido'
              })}
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Contraseña
                </span>
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-500"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <div className="mt-1">
                <Input
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message}
                  hasError={!!errors.password}
                  {...register('password', {
                    required: 'La contraseña es requerida'
                  })}
                />
              </div>
            </div>

            <Checkbox
              checked={watch('rememberMe')}
              onCheckedChange={checked =>
                setValue('rememberMe', checked === true)
              }
              label="Recordarme"
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>

            <p className="text-center text-sm text-gray-600">
              ¿No tienes una cuenta?{' '}
              <Link to="/contact" className="text-blue-600 hover:text-blue-500">
                Contacta a soporte
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
