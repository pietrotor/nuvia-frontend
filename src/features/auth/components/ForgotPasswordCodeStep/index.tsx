import { Button, Hash } from 'design-system-eduno'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import {
  FORGOT_PASSWORD_COPY,
  PASSWORD_RESET_CODE_LENGTH,
  PASSWORD_RESET_RESEND_COOLDOWN_SECONDS
} from '../../constants'
import { RecoveryStepHeader } from '../RecoveryStepHeader'
import { VerificationCodeInput } from '../VerificationCodeInput'

interface ICodeForm {
  code: string
}

interface IForgotPasswordCodeStepProps {
  email: string
  isVerifying: boolean
  isResending: boolean
  onVerify: (code: string) => void
  onResend: () => void
  onChangeEmail: () => void
}

export const ForgotPasswordCodeStep = ({
  email,
  isVerifying,
  isResending,
  onVerify,
  onResend,
  onChangeEmail
}: IForgotPasswordCodeStepProps) => {
  const [secondsLeft, setSecondsLeft] = useState(
    PASSWORD_RESET_RESEND_COOLDOWN_SECONDS
  )

  const {
    control,
    handleSubmit,
    formState: { isValid }
  } = useForm<ICodeForm>({
    defaultValues: { code: '' },
    mode: 'onChange'
  })

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = window.setTimeout(() => setSecondsLeft(value => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [secondsLeft])

  const copy = FORGOT_PASSWORD_COPY.codeStep
  const canResend = secondsLeft <= 0 && !isResending

  return (
    <div>
      <RecoveryStepHeader
        icon={Hash}
        eyebrow={copy.eyebrow}
        title={copy.title}
      >
        {copy.subtitle}{' '}
        <strong className="font-medium text-foreground">{email}</strong>.
      </RecoveryStepHeader>

      <form
        noValidate
        onSubmit={handleSubmit(values => onVerify(values.code.trim()))}
        className="mt-8 flex flex-col gap-6"
      >
        <Controller
          control={control}
          name="code"
          rules={{
            required: MESSAGE_VALIDATION_ERRORS.required,
            pattern: {
              value: new RegExp(`^\\d{${PASSWORD_RESET_CODE_LENGTH}}$`),
              message: MESSAGE_VALIDATION_ERRORS.invalidField
            }
          }}
          render={({ field, fieldState }) => (
            <VerificationCodeInput
              id="forgot-password-code"
              label={copy.code}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              disabled={isVerifying}
            />
          )}
        />

        <Button
          type="submit"
          fullWidth
          isLoading={isVerifying}
          disabled={!isValid || isVerifying}
        >
          {isVerifying ? copy.submitting : copy.submit}
        </Button>
      </form>

      <div className="mt-6 rounded-lg bg-muted/40 p-4">
        <p className="text-pretty text-xs text-muted-foreground">
          {copy.spamHint}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {canResend ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                onResend()
                setSecondsLeft(PASSWORD_RESET_RESEND_COOLDOWN_SECONDS)
              }}
            >
              {copy.resend}
            </Button>
          ) : (
            <span
              className="px-3 py-2 text-xs text-muted-foreground tabular-nums"
              aria-live="polite"
            >
              {copy.resendWait(secondsLeft)}
            </span>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onChangeEmail}
          >
            {copy.changeEmail}
          </Button>
        </div>
      </div>
    </div>
  )
}
