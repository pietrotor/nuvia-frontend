import { Button, Input, Lock } from 'design-system-eduno'
import { useForm, useWatch } from 'react-hook-form'

import {
  PasswordMatchFeedback,
  PasswordRequirements
} from '@/components'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PATTERNS
} from '@/utils/validations'

import { FORGOT_PASSWORD_COPY } from '../../constants'
import { RecoveryStepHeader } from '../RecoveryStepHeader'

interface IPasswordForm {
  newPassword: string
  confirmPassword: string
}

interface IForgotPasswordPasswordStepProps {
  isLoading: boolean
  onSubmit: (newPassword: string) => void
}

export const ForgotPasswordPasswordStep = ({
  isLoading,
  onSubmit
}: IForgotPasswordPasswordStepProps) => {
  const {
    register,
    handleSubmit,
    getValues,
    control,
    formState: { errors, isValid }
  } = useForm<IPasswordForm>({
    defaultValues: {
      newPassword: '',
      confirmPassword: ''
    },
    mode: 'onChange'
  })

  const copy = FORGOT_PASSWORD_COPY.passwordStep
  const newPassword = useWatch({ control, name: 'newPassword' })
  const confirmPassword = useWatch({ control, name: 'confirmPassword' })

  return (
    <div>
      <RecoveryStepHeader
        icon={Lock}
        eyebrow={copy.eyebrow}
        title={copy.title}
      >
        {copy.subtitle}
      </RecoveryStepHeader>

      <form
        noValidate
        onSubmit={handleSubmit(values => onSubmit(values.newPassword))}
        className="mt-8 flex flex-col gap-5"
      >
        <Input
          id="forgot-password-new"
          label={copy.password}
          type="password"
          autoComplete="new-password"
          error={errors.newPassword?.message}
          hasError={!!errors.newPassword}
          {...register('newPassword', {
            required: MESSAGE_VALIDATION_ERRORS.required,
            minLength: {
              value: PASSWORD_MIN_LENGTH,
              message: MESSAGE_VALIDATION_ERRORS.invalidPassword
            },
            maxLength: {
              value: PASSWORD_MAX_LENGTH,
              message: MESSAGE_VALIDATION_ERRORS.tooLong(PASSWORD_MAX_LENGTH)
            },
            pattern: {
              value: PATTERNS.password,
              message: MESSAGE_VALIDATION_ERRORS.invalidPassword
            },
            deps: ['confirmPassword']
          })}
        />

        <PasswordRequirements password={newPassword} />

        <Input
          id="forgot-password-confirm"
          label={copy.confirm}
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          hasError={!!errors.confirmPassword}
          {...register('confirmPassword', {
            required: MESSAGE_VALIDATION_ERRORS.required,
            validate: value =>
              value === getValues('newPassword') ||
              MESSAGE_VALIDATION_ERRORS.passwordMismatch
          })}
        />

        <PasswordMatchFeedback
          password={newPassword}
          confirmation={confirmPassword}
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
    </div>
  )
}
