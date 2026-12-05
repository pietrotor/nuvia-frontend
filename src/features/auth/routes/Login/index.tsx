import { useQueryClient } from '@tanstack/react-query'
import { Button, Checkbox, Input, Typography } from 'design-system-eduno'
import Cookies from 'js-cookie'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import { COOKIE_NAME, SITE_NAME } from '@/config'
import { routerManager } from '@/routes'
import { AppRoutesEnum, resolveRoutePath } from '@/utils'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { LoginAside } from '../../components/LoginAside'
import { LOGIN_COPY, REMEMBERED_SESSION_DAYS } from '../../constants'
import { useAuth } from '../../hooks'
import { CURRENT_USER_QUERY_KEY } from '../../services'
import { useAuthStore } from '../../store'
import type { ILoginForm } from '../../types'

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue
  } = useForm<ILoginForm>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true
    }
  })

  const {
    login: { isLoading, onLogin }
  } = useAuth()

  const setUser = useAuthStore(state => state.setUser)
  const queryClient = useQueryClient()

  const rememberMe = useWatch({ control, name: 'rememberMe' })

  const onSubmit = (data: ILoginForm) => {
    onLogin({
      data,
      config: {
        onSuccess({ token, user }) {
          toast.success(LOGIN_COPY.success)
          Cookies.set(COOKIE_NAME, token, {
            expires: data.rememberMe ? REMEMBERED_SESSION_DAYS : undefined
          })
          /*
           * The cache survives a logout — it is module scoped and leaving the panel is a
           * client navigation, not a reload. Everything under it belongs to whoever was
           * logged in before, so the new session starts on an empty one and answers
           * `/auth/me` from the login response instead of asking again.
           */
          queryClient.removeQueries()
          queryClient.setQueryData(CURRENT_USER_QUERY_KEY, user)
          setUser(user)
          // `replace`, and not a push, because the guard sends an authenticated session off
          // this route anyway: pushing would leave a login in the history that the back
          // button can only bounce straight out of.
          routerManager.to({
            name: AppRoutesEnum.AGENDA,
            replace: true
          })
        }
      }
    })
  }

  const year = new Date().getFullYear()

  return (
    <main className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <LoginAside />

      {/* Three rows — brand, the form centred, a pinned footer — so the column reads top to
       * bottom instead of leaving one block floating in the middle of the height. */}
      <div className="flex flex-col px-6 py-8 sm:px-10 sm:py-10">
        {/* The aside carries the brand from lg up; below that this is the only logo. */}
        <img
          src="/assets/images/logo.png"
          alt={SITE_NAME}
          className="h-7 w-auto self-start lg:hidden"
        />

        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="mx-auto w-full max-w-sm">
            <div className="flex flex-col gap-1.5">
              <Typography
                variant="h1"
                className="text-2xl font-semibold tracking-tight"
              >
                {LOGIN_COPY.title}
              </Typography>
              <p className="text-pretty text-sm text-muted-foreground">
                {LOGIN_COPY.subtitle}
              </p>
            </div>

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 flex flex-col gap-5"
            >
              <Input
                id="login-email"
                label={LOGIN_COPY.email}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={LOGIN_COPY.emailPlaceholder}
                error={errors.email?.message}
                hasError={!!errors.email}
                {...register('email', {
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  pattern: {
                    value: PATTERNS.isEmail,
                    message: MESSAGE_VALIDATION_ERRORS.invalidEmail
                  }
                })}
              />

              <Input
                id="login-password"
                label={LOGIN_COPY.password}
                type="password"
                autoComplete="current-password"
                error={errors.password?.message}
                hasError={!!errors.password}
                {...register('password', {
                  required: MESSAGE_VALIDATION_ERRORS.required
                })}
              />

              <div className="flex items-center justify-between gap-3">
                <Checkbox
                  checked={rememberMe}
                  onCheckedChange={checked =>
                    setValue('rememberMe', checked === true)
                  }
                  label={LOGIN_COPY.rememberMe}
                />
                <Link
                  to={resolveRoutePath(AppRoutesEnum.FORGOT_PASSWORD)}
                  className="shrink-0 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {LOGIN_COPY.forgotPassword}
                </Link>
              </div>

              <Button type="submit" fullWidth isLoading={isLoading}>
                {isLoading ? LOGIN_COPY.submitting : LOGIN_COPY.submit}
              </Button>
            </form>

            <p className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
              {LOGIN_COPY.help}
            </p>
          </div>
        </div>

        <footer className="mx-auto flex w-full max-w-sm flex-col gap-1 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span>{LOGIN_COPY.footerTagline}</span>
          <span className="shrink-0 tabular-nums">
            {LOGIN_COPY.footerRights(year)}
          </span>
        </footer>
      </div>
    </main>
  )
}
