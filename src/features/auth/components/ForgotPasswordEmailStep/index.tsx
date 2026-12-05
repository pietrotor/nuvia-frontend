import { ArrowLeft, Button, Input, ShieldCheck } from 'design-system-eduno'
import { useForm } from 'react-hook-form'

import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { FORGOT_PASSWORD_COPY } from '../../constants'
import { RecoveryStepHeader } from '../RecoveryStepHeader'

interface IEmailForm {
  email: string
}

interface IForgotPasswordEmailStepProps {
  defaultEmail?: string
  isLoading: boolean
  onSubmit: (email: string) => void
  onBackToLogin: () => void
}

export const ForgotPasswordEmailStep = ({
  defaultEmail = '',
  isLoading,
  onSubmit,
  onBackToLogin
}: IForgotPasswordEmailStepProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<IEmailForm>({
    defaultValues: { email: defaultEmail },
    mode: 'onChange'
  })

  const copy = FORGOT_PASSWORD_COPY.emailStep

  return (
    <div>
      <RecoveryStepHeader
        icon={ShieldCheck}
        eyebrow={copy.eyebrow}
        title={copy.title}
      >
        {copy.subtitle}
      </RecoveryStepHeader>

      <form
        noValidate
        onSubmit={handleSubmit(values => onSubmit(values.email.trim()))}
        className="mt-8 flex flex-col gap-5"
      >
        <Input
          id="forgot-password-email"
          label={copy.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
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

        <Button
          type="submit"
          fullWidth
          isLoading={isLoading}
          disabled={!isValid || isLoading}
        >
          {isLoading ? copy.submitting : copy.submit}
        </Button>
      </form>

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onBackToLogin}
        className="mt-5"
      >
        <ArrowLeft className="mr-2 size-4" aria-hidden />
        {copy.backToLogin}
      </Button>
    </div>
  )
}
