import { Check } from 'design-system-eduno'

import { cn } from '@/utils'

import { FORGOT_PASSWORD_COPY } from '../../constants'

export type TRecoveryStep = 'email' | 'code' | 'password'

interface IRecoveryProgressProps {
  currentStep: TRecoveryStep
}

const STEPS: TRecoveryStep[] = ['email', 'code', 'password']

export const RecoveryProgress = ({
  currentStep
}: IRecoveryProgressProps) => {
  const currentIndex = STEPS.indexOf(currentStep)

  return (
    <nav
      aria-label={FORGOT_PASSWORD_COPY.progress.label}
      className="mb-10"
    >
      <ol className="grid grid-cols-3">
        {STEPS.map((step, index) => {
          const isComplete = index < currentIndex
          const isCurrent = index === currentIndex

          return (
            <li
              key={step}
              className={cn(
                'relative flex flex-col items-center gap-2 text-center',
                index > 0 &&
                  "before:absolute before:right-1/2 before:top-3 before:h-px before:w-full before:bg-border before:content-['']",
                index > 0 && index <= currentIndex && 'before:bg-primary'
              )}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span
                className={cn(
                  'relative z-10 flex size-6 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground',
                  (isCurrent || isComplete) &&
                    'bg-primary text-primary-foreground'
                )}
                aria-hidden
              >
                {isComplete ? <Check className="size-3.5" /> : index + 1}
              </span>
              <span
                className={cn(
                  'text-xs text-muted-foreground',
                  isCurrent && 'font-medium text-foreground'
                )}
              >
                {FORGOT_PASSWORD_COPY.progress.steps[index]}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
