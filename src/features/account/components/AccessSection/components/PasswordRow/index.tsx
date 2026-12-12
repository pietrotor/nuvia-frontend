import { Button, Input } from 'design-system-eduno'
import { Controller, useWatch } from 'react-hook-form'

import {
  PasswordMatchFeedback,
  PasswordRequirements
} from '@/components'
import { useDisclosure } from '@/hooks'
import {
  MESSAGE_VALIDATION_ERRORS,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PATTERNS
} from '@/utils/validations'

import { ACCOUNT_COPY } from '../../../../constants'
import { usePasswordForm } from '../../../../hooks/usePasswordForm'

const { access } = ACCOUNT_COPY

/**
 * Changing the password is rare, so it stays a single row until it is asked for; three
 * empty fields open by default would be the loudest thing on the page.
 */
export const PasswordRow = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { form, submit, isPending } = usePasswordForm({ onSaved: onClose })
  const newPassword = useWatch({
    control: form.control,
    name: 'newPassword'
  })
  const confirmPassword = useWatch({
    control: form.control,
    name: 'confirmPassword'
  })

  const close = () => {
    form.reset()
    onClose()
  }

  return (
    <div className="flex flex-col gap-5 pt-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-sm font-medium text-foreground">
            {access.password}
          </p>
          <p className="text-xs text-muted-foreground">
            {isOpen ? access.nextHint : access.passwordHint}
          </p>
        </div>
        {isOpen ? null : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onOpen()}
            aria-controls="account-password-form"
            className="-mr-2 -mt-1 shrink-0"
          >
            {access.change}
          </Button>
        )}
      </div>

      {isOpen ? (
        <form
          id="account-password-form"
          noValidate
          onSubmit={event => {
            event.preventDefault()
            void submit()
          }}
          className="flex flex-col gap-5"
        >
          <Controller
            control={form.control}
            name="currentPassword"
            rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
            render={({ field, fieldState }) => (
              <Input
                id="account-current-password"
                label={access.current}
                type="password"
                autoComplete="current-password"
                autoFocus
                {...field}
                disabled={isPending}
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
            )}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Controller
                control={form.control}
                name="newPassword"
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  minLength: {
                    value: PASSWORD_MIN_LENGTH,
                    message: MESSAGE_VALIDATION_ERRORS.invalidPassword
                  },
                  maxLength: {
                    value: PASSWORD_MAX_LENGTH,
                    message:
                      MESSAGE_VALIDATION_ERRORS.tooLong(PASSWORD_MAX_LENGTH)
                  },
                  pattern: {
                    value: PATTERNS.password,
                    message: MESSAGE_VALIDATION_ERRORS.invalidPassword
                  },
                  validate: (value, values) =>
                    value !== values.currentPassword ||
                    MESSAGE_VALIDATION_ERRORS.samePassword,
                  deps: ['confirmPassword']
                }}
                render={({ field, fieldState }) => (
                  <Input
                    id="account-new-password"
                    label={access.next}
                    type="password"
                    autoComplete="new-password"
                    {...field}
                    disabled={isPending}
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />
              <PasswordRequirements password={newPassword} />
            </div>

            <div className="flex flex-col gap-3">
              <Controller
                control={form.control}
                name="confirmPassword"
                rules={{
                  required: MESSAGE_VALIDATION_ERRORS.required,
                  validate: (value, values) =>
                    value === values.newPassword ||
                    MESSAGE_VALIDATION_ERRORS.passwordMismatch
                }}
                render={({ field, fieldState }) => (
                  <Input
                    id="account-confirm-password"
                    label={access.confirm}
                    type="password"
                    autoComplete="new-password"
                    {...field}
                    disabled={isPending}
                    error={fieldState.error?.message}
                    hasError={Boolean(fieldState.error)}
                  />
                )}
              />
              <PasswordMatchFeedback
                password={newPassword}
                confirmation={confirmPassword}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={close}
              disabled={isPending}
            >
              {access.cancel}
            </Button>
            <Button
              type="submit"
              isLoading={isPending}
              disabled={!form.formState.isValid || isPending}
            >
              {access.save}
            </Button>
          </div>
        </form>
      ) : null}
    </div>
  )
}
