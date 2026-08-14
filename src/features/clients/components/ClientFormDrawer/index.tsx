import {
  Alert,
  Button,
  Drawer,
  Input,
  Label,
  Textarea
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { DetailSection } from '@/components/DetailSection'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { MESSAGE_VALIDATION_ERRORS, PATTERNS } from '@/utils/validations'

import { CLIENTS_COPY } from '../../constants'
import { useClientForm } from '../../hooks/useClientForm'

interface IClientFormDrawerProps {
  clientId?: string | null
  onClose: () => void
}

export const ClientFormDrawer = ({
  clientId,
  onClose
}: IClientFormDrawerProps) => {
  const overlay = useAnimatedOverlay({ onClose })
  const {
    form,
    submit,
    isPending,
    isSaving,
    isEditing,
    isLoadingClient,
    hasClientLoadError,
    retryClient
  } = useClientForm({ clientId, onSaved: overlay.close })

  return (
    <Drawer
      open={overlay.isOpen}
      onOpenChange={open => !open && overlay.close()}
      title={isEditing ? CLIENTS_COPY.editTitle : CLIENTS_COPY.createTitle}
      description={
        isEditing
          ? CLIENTS_COPY.editDescription
          : CLIENTS_COPY.createDescription
      }
      size="xl"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={overlay.close} disabled={isPending}>
            {CLIENTS_COPY.cancel}
          </Button>
          <Button
            onClick={submit}
            isLoading={isSaving}
            disabled={isPending || isLoadingClient || hasClientLoadError}
          >
            {CLIENTS_COPY.save}
          </Button>
        </div>
      }
    >
      {hasClientLoadError ? (
        <Alert variant="destructive">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{CLIENTS_COPY.detailLoadError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void retryClient()}
            >
              {CLIENTS_COPY.retry}
            </Button>
          </div>
        </Alert>
      ) : (
        <form
          onSubmit={event => {
            event.preventDefault()
            void submit()
          }}
          aria-busy={isLoadingClient}
          className="flex flex-col gap-5"
        >
        <DetailSection title={CLIENTS_COPY.detail.personalData}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Controller
              control={form.control}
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
                  <Label htmlFor="client-name">{CLIENTS_COPY.fields.name}</Label>
                  <Input
                    id="client-name"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="name"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error ? 'client-name-error' : undefined
                    }
                    placeholder={CLIENTS_COPY.placeholders.name}
                  />
                  {fieldState.error?.message ? (
                    <p id="client-name-error" className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="phoneE164"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                pattern: {
                  value: PATTERNS.phoneE164,
                  message: MESSAGE_VALIDATION_ERRORS.invalidPhone
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="client-phone">{CLIENTS_COPY.fields.phone}</Label>
                  <Input
                    id="client-phone"
                    type="tel"
                    inputMode="tel"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="tel"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error ? 'client-phone-error' : undefined
                    }
                    placeholder={CLIENTS_COPY.placeholders.phone}
                  />
                  {fieldState.error?.message ? (
                    <p id="client-phone-error" className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="email"
              rules={{
                pattern: {
                  value: PATTERNS.isEmail,
                  message: MESSAGE_VALIDATION_ERRORS.invalidEmail
                }
              }}
              render={({ field, fieldState }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="client-email">{CLIENTS_COPY.fields.email}</Label>
                  <Input
                    id="client-email"
                    type="email"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="email"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error ? 'client-email-error' : undefined
                    }
                    placeholder={CLIENTS_COPY.placeholders.email}
                  />
                  {fieldState.error?.message ? (
                    <p id="client-email-error" className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="birthDate"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="client-birth-date">
                    {CLIENTS_COPY.fields.birthDate}
                  </Label>
                  <Input
                    id="client-birth-date"
                    type="date"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="bday"
                  />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="identificationType"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="client-identification-type">
                    {CLIENTS_COPY.fields.identificationType}
                  </Label>
                  <Input
                    id="client-identification-type"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="off"
                    placeholder={CLIENTS_COPY.placeholders.identificationType}
                  />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="identificationNumber"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="client-identification-number">
                    {CLIENTS_COPY.fields.identificationNumber}
                  </Label>
                  <Input
                    id="client-identification-number"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="off"
                    placeholder={CLIENTS_COPY.placeholders.identificationNumber}
                  />
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="address"
              render={({ field }) => (
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <Label htmlFor="client-address">
                    {CLIENTS_COPY.fields.address}
                  </Label>
                  <Input
                    id="client-address"
                    {...field}
                    disabled={isPending || isLoadingClient}
                    autoComplete="street-address"
                    placeholder={CLIENTS_COPY.placeholders.address}
                  />
                </div>
              )}
            />
          </div>
        </DetailSection>

        <DetailSection title={CLIENTS_COPY.fields.notes}>
          <Controller
            control={form.control}
            name="notes"
            render={({ field }) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="client-notes">{CLIENTS_COPY.fields.notes}</Label>
                <Textarea
                  id="client-notes"
                  {...field}
                  disabled={isPending || isLoadingClient}
                  placeholder={CLIENTS_COPY.placeholders.notes}
                  rows={4}
                />
              </div>
            )}
          />
        </DetailSection>
        </form>
      )}
    </Drawer>
  )
}
