import { Check, CircleX } from 'design-system-eduno'

import { cn } from '@/utils'
import {
  getPasswordRequirements,
  PASSWORD_MIN_LENGTH,
  PASSWORD_REQUIREMENTS_COPY
} from '@/utils/validations'

interface IPasswordRequirementsProps {
  password: string
}

interface IPasswordMatchFeedbackProps {
  password: string
  confirmation: string
}

const REQUIREMENT_LABELS = [
  PASSWORD_REQUIREMENTS_COPY.minimumLength(PASSWORD_MIN_LENGTH),
  PASSWORD_REQUIREMENTS_COPY.uppercase,
  PASSWORD_REQUIREMENTS_COPY.lowercase,
  PASSWORD_REQUIREMENTS_COPY.numberOrSymbol
]

export const PasswordRequirements = ({
  password
}: IPasswordRequirementsProps) => {
  const requirements = getPasswordRequirements(password)
  const score = requirements.filter(Boolean).length

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-foreground">
          {PASSWORD_REQUIREMENTS_COPY.strength}
        </span>
        <span
          className={cn(
            'font-medium',
            score === REQUIREMENT_LABELS.length
              ? 'text-success'
              : 'text-muted-foreground'
          )}
          aria-live="polite"
        >
          {PASSWORD_REQUIREMENTS_COPY.strengthLevels[score]}
        </span>
      </div>

      <div
        className="grid grid-cols-4 gap-2"
        role="progressbar"
        aria-label={PASSWORD_REQUIREMENTS_COPY.strength}
        aria-valuemin={0}
        aria-valuemax={REQUIREMENT_LABELS.length}
        aria-valuenow={score}
      >
        {REQUIREMENT_LABELS.map((label, index) => (
          <span
            key={label}
            className={cn(
              'h-1.5 rounded-full bg-muted transition-colors duration-150',
              index < score && 'bg-primary',
              score === REQUIREMENT_LABELS.length && 'bg-success'
            )}
          />
        ))}
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-foreground">
          {PASSWORD_REQUIREMENTS_COPY.title}
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {REQUIREMENT_LABELS.map((label, index) => {
            const isMet = requirements[index]

            return (
              <li
                key={label}
                className={cn(
                  'flex items-center gap-2 text-xs',
                  isMet ? 'text-success' : 'text-muted-foreground'
                )}
              >
                <span
                  className={cn(
                    'flex size-4 shrink-0 items-center justify-center rounded-full bg-muted',
                    isMet && 'bg-success text-success-foreground'
                  )}
                  aria-hidden
                >
                  {isMet ? <Check className="size-3" /> : null}
                </span>
                <span>{label}</span>
                <span className="sr-only">
                  {isMet ? ', cumplido' : ', pendiente'}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export const PasswordMatchFeedback = ({
  password,
  confirmation
}: IPasswordMatchFeedbackProps) => {
  if (!confirmation) return null

  const matches = password === confirmation

  return (
    <p
      className={cn(
        'flex items-center gap-2 text-xs font-medium',
        matches ? 'text-success' : 'text-destructive'
      )}
      aria-live="polite"
    >
      {matches ? (
        <Check className="size-4" aria-hidden />
      ) : (
        <CircleX className="size-4" aria-hidden />
      )}
      {matches
        ? PASSWORD_REQUIREMENTS_COPY.match
        : PASSWORD_REQUIREMENTS_COPY.mismatch}
    </p>
  )
}
