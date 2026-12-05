import { Button, Input } from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { cn } from '@/utils/cn'
import { MESSAGE_VALIDATION_ERRORS } from '@/utils/validations'

import { ACCOUNT_COPY, NAME_MIN_LENGTH } from '../../constants'
import { useProfileForm } from '../../hooks/useProfileForm'
import { AccountSection } from '../AccountSection'

import { ProfilePhoneField } from './components/ProfilePhoneField'
import type { IProfileSectionProps } from './types'

const { profile } = ACCOUNT_COPY

export const ProfileSection = ({ user }: IProfileSectionProps) => {
  const { form, submit, isPending, isDirty } = useProfileForm(user)
  const hasPhone = Boolean(user.tenantId)

  return (
    <AccountSection title={profile.title} description={profile.description}>
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
        className="flex flex-col gap-5"
      >
        <div className={cn('grid gap-5', hasPhone && 'sm:grid-cols-2')}>
          <Controller
            control={form.control}
            name="name"
            rules={{
              required: MESSAGE_VALIDATION_ERRORS.required,
              validate: value =>
                value.trim().length >= NAME_MIN_LENGTH ||
                MESSAGE_VALIDATION_ERRORS.tooShort(NAME_MIN_LENGTH)
            }}
            render={({ field, fieldState }) => (
              <Input
                id="account-name"
                label={profile.name}
                autoComplete="name"
                {...field}
                disabled={isPending}
                error={fieldState.error?.message}
                hasError={Boolean(fieldState.error)}
              />
            )}
          />

          {hasPhone ? (
            <ProfilePhoneField control={form.control} disabled={isPending} />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            className={cn(
              'text-sm',
              isDirty ? 'font-medium text-foreground' : 'text-muted-foreground'
            )}
            aria-live="polite"
          >
            {isDirty ? profile.dirty : profile.clean}
          </p>

          <div className="flex items-center gap-2">
            {isDirty ? (
              <Button
                type="button"
                variant="ghost"
                onClick={() => form.reset()}
                disabled={isPending}
              >
                {profile.discard}
              </Button>
            ) : null}
            <Button
              type="submit"
              isLoading={isPending}
              disabled={!isDirty || isPending}
            >
              {profile.save}
            </Button>
          </div>
        </div>
      </form>
    </AccountSection>
  )
}
