import { useState } from 'react'
import { toast } from 'sonner'

import { SITE_NAME } from '@/config'
import { routerManager } from '@/routes'
import { AppRoutesEnum, getApiError } from '@/utils'

import { ForgotPasswordCodeStep } from '../../components/ForgotPasswordCodeStep'
import { ForgotPasswordEmailStep } from '../../components/ForgotPasswordEmailStep'
import { ForgotPasswordPasswordStep } from '../../components/ForgotPasswordPasswordStep'
import { LoginAside } from '../../components/LoginAside'
import {
  RecoveryProgress,
  type TRecoveryStep
} from '../../components/RecoveryProgress'
import { FORGOT_PASSWORD_COPY } from '../../constants'
import {
  useConfirmPasswordReset,
  useRequestPasswordReset,
  useVerifyPasswordResetCode
} from '../../services'

export const ForgotPassword = () => {
  const [step, setStep] = useState<TRecoveryStep>('email')
  const [email, setEmail] = useState('')
  const [resetToken, setResetToken] = useState('')

  const requestReset = useRequestPasswordReset()
  const verifyCode = useVerifyPasswordResetCode()
  const confirmReset = useConfirmPasswordReset()

  const year = new Date().getFullYear()

  const handleRequest = (nextEmail: string) => {
    const normalized = nextEmail.trim().toLowerCase()
    requestReset.mutate(
      { email: normalized },
      {
        onSuccess: () => {
          setEmail(normalized)
          setStep('code')
          toast.success(FORGOT_PASSWORD_COPY.requestAccepted)
        },
        onError: error => {
          toast.error(getApiError(error).message)
        }
      }
    )
  }

  const handleVerify = (code: string) => {
    verifyCode.mutate(
      { email, code },
      {
        onSuccess: ({ resetToken: token }) => {
          setResetToken(token)
          setStep('password')
        },
        onError: error => {
          toast.error(getApiError(error).message)
        }
      }
    )
  }

  const handleConfirm = (newPassword: string) => {
    confirmReset.mutate(
      { resetToken, newPassword },
      {
        onSuccess: () => {
          toast.success(FORGOT_PASSWORD_COPY.success)
          routerManager.to({ name: AppRoutesEnum.LOGIN, replace: true })
        },
        onError: error => {
          toast.error(getApiError(error).message)
        }
      }
    )
  }

  return (
    <main className="grid min-h-dvh grid-cols-1 bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <LoginAside />

      <div className="flex flex-col px-6 py-8 sm:px-10 sm:py-10">
        <img
          src="/assets/images/logo.png"
          alt={SITE_NAME}
          className="h-7 w-auto self-start lg:hidden"
        />

        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="mx-auto w-full max-w-md">
            <RecoveryProgress currentStep={step} />

            {step === 'email' ? (
              <ForgotPasswordEmailStep
                defaultEmail={email}
                isLoading={requestReset.isPending}
                onSubmit={handleRequest}
                onBackToLogin={() =>
                  routerManager.to({ name: AppRoutesEnum.LOGIN })
                }
              />
            ) : null}

            {step === 'code' ? (
              <ForgotPasswordCodeStep
                email={email}
                isVerifying={verifyCode.isPending}
                isResending={requestReset.isPending}
                onVerify={handleVerify}
                onResend={() => handleRequest(email)}
                onChangeEmail={() => {
                  setResetToken('')
                  setStep('email')
                }}
              />
            ) : null}

            {step === 'password' ? (
              <ForgotPasswordPasswordStep
                isLoading={confirmReset.isPending}
                onSubmit={handleConfirm}
              />
            ) : null}
          </div>
        </div>

        <footer className="mx-auto flex w-full max-w-md flex-col gap-1 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span>{FORGOT_PASSWORD_COPY.footerTagline}</span>
          <span className="shrink-0 tabular-nums">
            {FORGOT_PASSWORD_COPY.footerRights(year)}
          </span>
        </footer>
      </div>
    </main>
  )
}
