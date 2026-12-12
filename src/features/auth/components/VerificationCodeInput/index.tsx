import { ErrorField, Input, Label } from 'design-system-eduno'
import {
  useRef,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent
} from 'react'

import { PASSWORD_RESET_CODE_LENGTH } from '../../constants'

interface IVerificationCodeInputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  disabled?: boolean
}

export const VerificationCodeInput = ({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  disabled
}: IVerificationCodeInputProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  const focusDigit = (index: number) => {
    const nextIndex = Math.min(
      Math.max(index, 0),
      PASSWORD_RESET_CODE_LENGTH - 1
    )
    inputRefs.current[nextIndex]?.focus()
    inputRefs.current[nextIndex]?.select()
  }

  const replaceDigit = (index: number, digit: string) => {
    const digits = Array.from(
      { length: PASSWORD_RESET_CODE_LENGTH },
      (_, digitIndex) => value[digitIndex] ?? ''
    )
    digits[index] = digit
    onChange(digits.join('').slice(0, PASSWORD_RESET_CODE_LENGTH))
  }

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(/\D/g, '')

    if (!digits) {
      onChange(`${value.slice(0, index)}${value.slice(index + 1)}`)
      return
    }

    if (digits.length > 1) {
      const nextValue = `${value.slice(0, index)}${digits}${value.slice(
        index + digits.length
      )}`.slice(0, PASSWORD_RESET_CODE_LENGTH)
      onChange(nextValue)
      focusDigit(Math.min(index + digits.length, PASSWORD_RESET_CODE_LENGTH - 1))
      return
    }

    replaceDigit(index, digits)
    if (index < PASSWORD_RESET_CODE_LENGTH - 1) focusDigit(index + 1)
  }

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusDigit(index - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusDigit(index + 1)
    }
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      event.preventDefault()
      onChange(`${value.slice(0, index - 1)}${value.slice(index)}`)
      focusDigit(index - 1)
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const digits = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, PASSWORD_RESET_CODE_LENGTH)

    if (!digits) return

    event.preventDefault()
    onChange(digits)
    focusDigit(Math.min(digits.length, PASSWORD_RESET_CODE_LENGTH - 1))
  }

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{label}</legend>
      <Label htmlFor={`${id}-1`}>{label}</Label>
      <div className="mt-2 grid grid-cols-6 gap-2" onPaste={handlePaste}>
        {Array.from({ length: PASSWORD_RESET_CODE_LENGTH }, (_, index) => (
          <Input
            key={index}
            ref={element => {
              inputRefs.current[index] = element
            }}
            id={`${id}-${index + 1}`}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={index === 0 ? PASSWORD_RESET_CODE_LENGTH : 1}
            value={value[index] ?? ''}
            disabled={disabled}
            hasError={Boolean(error)}
            aria-label={`Dígito ${index + 1} de ${PASSWORD_RESET_CODE_LENGTH}`}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={Boolean(error)}
            onChange={event => handleChange(index, event)}
            onKeyDown={event => handleKeyDown(index, event)}
            onFocus={event => {
              if (index > value.length) {
                focusDigit(value.length)
                return
              }
              event.currentTarget.select()
            }}
            onBlur={onBlur}
            className="h-12 min-w-0 px-0 text-center text-xl font-semibold tabular-nums"
          />
        ))}
      </div>
      <div id={`${id}-error`}>
        <ErrorField error={error} />
      </div>
    </fieldset>
  )
}
