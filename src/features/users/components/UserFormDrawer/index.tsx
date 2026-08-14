import {
  Button,
  Drawer,
  Input,
  Label,
  Selector
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { USER_ROLE_OPTIONS, USERS_COPY } from '../../constants'
import { useUserForm } from '../../hooks/useUserForm'
import type { ITenantUser } from '../../types'

interface IUserFormDrawerProps {
  user?: ITenantUser | null
  onClose: () => void
}

export const UserFormDrawer = ({ user, onClose }: IUserFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const { createForm, roleForm, submit, isPending, isEditing } = useUserForm({
    user,
    onSaved: overlay.close
  })

  return (
    <Drawer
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
        onSubmit={event => {
          event.preventDefault()
          void submit()
        }}
        className="flex flex-col gap-5"
      >
        {isEditing ? (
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
        ) : (
          <>
            <Controller
              control={createForm.control}
              name="name"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                minLength: {
                  value: 2,
                  message: MESSAGE_VALIDATION_ERRORS.required
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="user-name">{USERS_COPY.fields.name}</Label>
                  <Input
                    id="user-name"
                    {...field}
                    disabled={isPending}
                    placeholder="Ana Quiroga"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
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
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="user-email">{USERS_COPY.fields.email}</Label>
                  <Input
                    id="user-email"
                    type="email"
                    {...field}
                    disabled={isPending}
                    placeholder="ana@centro.bo"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={createForm.control}
              name="password"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                minLength: {
                  value: 8,
                  message: MESSAGE_VALIDATION_ERRORS.required
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="user-password">
                    {USERS_COPY.fields.password}
                  </Label>
                  <Input
                    id="user-password"
                    type="password"
                    {...field}
                    disabled={isPending}
                    autoComplete="new-password"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={createForm.control}
              name="phone"
              rules={{
                pattern: {
                  value: /^$|^\+?[0-9]{8,15}$/,
                  message: MESSAGE_VALIDATION_ERRORS.invalidPhone
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="user-phone">{USERS_COPY.fields.phone}</Label>
                  <Input
                    id="user-phone"
                    {...field}
                    disabled={isPending}
                    placeholder="+59171234567"
                  />
                  {fieldState.error?.message ? (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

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
    </Drawer>
  )
}
