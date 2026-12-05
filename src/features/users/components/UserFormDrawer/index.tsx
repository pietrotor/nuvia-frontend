import {
  Button,
  Input,
  Selector
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { DrawerLayerId, StackedDrawer } from '@/components'
import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import {
  MESSAGE_VALIDATION_ERRORS,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PATTERNS
} from '@/utils/validations'

import { USER_ROLE_OPTIONS, USERS_COPY } from '../../constants'
import { useUserForm } from '../../hooks/useUserForm'
import type { ITenantUser } from '../../types'

interface IUserFormDrawerProps {
  user?: ITenantUser | null
  onClose: () => void
}

export const UserFormDrawer = ({ user, onClose }: IUserFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const { createForm, editForm, roleForm, submit, isPending, isEditing } =
    useUserForm({
      user,
      onSaved: overlay.close
    })
  const { countryCode, isReady } = useBusinessCountry()

  const renderPhoneField = (
    control: typeof createForm.control,
    id: string
  ) => (
    <Controller
      control={control}
      name="phone"
      render={({ field }) => {
        const isPhoneBlocked = !isReady && !field.value

        return (
          <PhoneE164Field
            id={id}
            label={USERS_COPY.fields.phone}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            defaultCountry={countryCode}
            disabled={isPending || isPhoneBlocked}
            countrySelectorDisabled={isPhoneBlocked}
          />
        )
      }}
    />
  )

  return (
    <StackedDrawer
      layerId={DrawerLayerId.UserForm}
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={isEditing ? USERS_COPY.editTitle : USERS_COPY.createTitle}
      description={
        isEditing ? USERS_COPY.editDescription : USERS_COPY.createDescription
      }
      size="sm"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={overlay.close} disabled={isPending}>
            Volver
          </Button>
          <Button onClick={submit} isLoading={isPending} disabled={isPending}>
            {USERS_COPY.save}
          </Button>
        </div>
      }
    >
      <form
        noValidate
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
        className="flex flex-col gap-5"
      >
        {isEditing ? (
          <>
            {renderPhoneField(editForm.control, 'user-edit-phone')}

            <Controller
              control={roleForm.control}
              name="role"
              rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
              render={({ field, fieldState }) => (
                <Selector
                  label={USERS_COPY.fields.role}
                  options={USER_ROLE_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={isPending}
                  hasError={Boolean(fieldState.error)}
                  error={fieldState.error?.message}
                />
              )}
            />
          </>
        ) : (
          <>
            <Controller
              control={createForm.control}
              name="name"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                minLength: {
                  value: 2,
                  message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
                }
              }}
              render={({ field, fieldState }) => (
                <Input
                  id="user-name"
                  label={USERS_COPY.fields.name}
                  {...field}
                  disabled={isPending}
                  placeholder="Ana Quiroga"
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
              )}
            />

            <Controller
              control={createForm.control}
              name="email"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                pattern: {
                  value: PATTERNS.isEmail,
                  message: MESSAGE_VALIDATION_ERRORS.invalidEmail
                }
              }}
              render={({ field, fieldState }) => (
                <Input
                  id="user-email"
                  label={USERS_COPY.fields.email}
                  type="email"
                  {...field}
                  disabled={isPending}
                  placeholder="ana@centro.bo"
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
              )}
            />

            <Controller
              control={createForm.control}
              name="password"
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
                }
              }}
              render={({ field, fieldState }) => (
                <Input
                  id="user-password"
                  label={USERS_COPY.fields.password}
                  type="password"
                  {...field}
                  disabled={isPending}
                  autoComplete="new-password"
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
              )}
            />

            {renderPhoneField(createForm.control, 'user-create-phone')}

            <Controller
              control={createForm.control}
              name="role"
              rules={{ required: MESSAGE_VALIDATION_ERRORS.required }}
              render={({ field, fieldState }) => (
                <Selector
                  label={USERS_COPY.fields.role}
                  options={USER_ROLE_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={isPending}
                  hasError={Boolean(fieldState.error)}
                  error={fieldState.error?.message}
                />
              )}
            />
          </>
        )}
      </form>
    </StackedDrawer>
  )
}
