import {
  Alert,
  Button,
  Input,
  Label,
  Textarea
} from 'design-system-eduno'
import { Controller } from 'react-hook-form'

import { DetailSection, DrawerLayerId, StackedDrawer } from '@/components'
import { PhoneE164Field } from '@/components/PhoneE164Field'
import { useAnimatedOverlay } from '@/hooks/useAnimatedOverlay'
import { useBusinessCountry } from '@/hooks/useBusinessCountry'
import {
  MESSAGE_VALIDATION_ERRORS,
  PATTERNS,
  validateRequiredPhoneE164
} from '@/utils/validations'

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
  const { countryCode, isReady } = useBusinessCountry()

  return (
    <StackedDrawer
      layerId={DrawerLayerId.ClientForm}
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
          noValidate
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
                  message: MESSAGE_VALIDATION_ERRORS.tooShort(2)
                }
              }}
              render={({ field, fieldState }) => (
                <Input
                  id="client-name"
                  label={CLIENTS_COPY.fields.name}
                  {...field}
                  disabled={isPending || isLoadingClient}
                  autoComplete="name"
                  aria-invalid={Boolean(fieldState.error)}
                  placeholder={CLIENTS_COPY.placeholders.name}
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
              )}
            />

            <Controller
              control={form.control}
              name="phoneE164"
              rules={{
                required: MESSAGE_VALIDATION_ERRORS.required,
                validate: validateRequiredPhoneE164
              }}
              render={({ field, fieldState }) => {
                const isPhoneBlocked = !isReady && !field.value

                return (
                  <PhoneE164Field
                    id="client-phone"
                    label={CLIENTS_COPY.fields.phone}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    defaultCountry={countryCode}
                    disabled={isPending || isLoadingClient || isPhoneBlocked}
                    countrySelectorDisabled={isPhoneBlocked}
                    required
                    error={fieldState.error?.message}
                  />
                )
              }}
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
                <Input
                  id="client-email"
                  label={CLIENTS_COPY.fields.email}
                  type="email"
                  {...field}
                  disabled={isPending || isLoadingClient}
                  autoComplete="email"
                  aria-invalid={Boolean(fieldState.error)}
                  placeholder={CLIENTS_COPY.placeholders.email}
                  error={fieldState.error?.message}
                  hasError={Boolean(fieldState.error)}
                />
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
    </StackedDrawer>
  )
}
